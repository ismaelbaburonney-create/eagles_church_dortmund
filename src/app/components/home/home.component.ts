import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  computed,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule, NgIf, NgStyle } from '@angular/common';
import * as AOS from 'aos';
import 'aos/dist/aos.css';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  getDoc,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SeoService } from '../../services/seo.service';
import { TranslateModule } from '@ngx-translate/core';
import {
  SERVICE_IMAGE_CATEGORIES,
  ServiceImage,
  ServiceImageCategory,
  getCategoryTranslationKey,
  sortServiceImagesNewestFirst,
} from '../../models/service-image.model';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, NgStyle, NgIf, CommonModule, FormsModule, TranslateModule],
})
export class HomeComponent implements AfterViewInit, OnInit, OnDestroy {

  showForm = false;
  newTime = '';
  serviceTime = '1:00 PM';
  // **New dynamic fields**
  serviceAddress = 'Zur vielfalt 21 , 44147 Dortmund\n';
  isLoggedIn = signal(false);
  isAdmin = signal(false);
  currentVerse: string = '';
  fadeIn = false;

  // Dynamic Church Service Image Gallery state
  readonly serviceCategories = SERVICE_IMAGE_CATEGORIES;
  readonly serviceImages = signal<ServiceImage[]>([]);
  readonly selectedGalleryCategory = signal<'ALL' | ServiceImageCategory>('ALL');
  readonly galleryLoading = signal(true);
  readonly galleryError = signal<string | null>(null);
  readonly lightboxImage = signal<ServiceImage | null>(null);

  readonly filteredServiceImages = computed(() => {
    const category = this.selectedGalleryCategory();
    const images = this.serviceImages();
    if (category === 'ALL') {
      return images;
    }
    return images.filter(img => img.category === category);
  });

  readonly categoryCounts = computed(() => {
    const counts: Record<string, number> = {};
    for (const cat of this.serviceCategories) {
      counts[cat.value] = 0;
    }
    for (const img of this.serviceImages()) {
      counts[img.category] = (counts[img.category] ?? 0) + 1;
    }
    return counts;
  });

  private subscriptions = new Subscription();

  safeVideoUrl: SafeResourceUrl;

  constructor(private cdr: ChangeDetectorRef,
              private fireStore: Firestore, // 🔑 inject Firestore
              private authService:AuthService,
              private sanitizer: DomSanitizer,
              private seo:SeoService


  ) {
    const videoUrl = "https://www.youtube.com/embed/yc38f1LcdZg";

    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
  }

  isVideoPlaying = true; // default true, fallback if autoplay fails

  @ViewChild('heroVideo') heroVideo!: ElementRef<HTMLVideoElement>;

  churchLocation = "zur vielfalt 21, 44147, Dortmund";

  readonly socialLinks = [
    {
      name: 'Facebook',
      handle: '@EaglesChurchDortmund',
      url: 'https://www.facebook.com/EaglesChurchDortmund/',
      urlDisplay: 'facebook.com/EaglesChurchDortmund',
      icon: 'bi bi-facebook',
      cardClass: 'social-card--facebook',
      actionText: 'Follow',
      description: 'News, announcements & live streams'
    },
    {
      name: 'Instagram',
      handle: '@eagles_church_dortmund',
      url: 'https://www.instagram.com/eagles_church_dortmund/',
      urlDisplay: 'instagram.com/eagles_church_dortmund',
      icon: 'bi bi-instagram',
      cardClass: 'social-card--instagram',
      actionText: 'Connect',
      description: 'Photos, stories & weekly moments'
    },
    {
      name: 'TikTok',
      handle: '@eagleschurchdortmund',
      url: 'https://www.tiktok.com/@eagleschurchdortmund',
      urlDisplay: 'tiktok.com/@eagleschurchdortmund',
      icon: 'bi bi-tiktok',
      cardClass: 'social-card--tiktok',
      actionText: 'Watch',
      description: 'Inspirational clips & youth messages'
    },
    {
      name: 'YouTube',
      handle: '@eagleschurchdortmund',
      url: 'https://www.youtube.com/@eagleschurchdortmund',
      urlDisplay: 'youtube.com/@eagleschurchdortmund',
      icon: 'bi bi-youtube',
      cardClass: 'social-card--youtube',
      actionText: 'Subscribe',
      description: 'Full services, worship & sermon archive'
    }
  ];


  latestMessage = {
    title: 'The Anchor of Hope',
    series: 'Summer Series',
    imageUrl: 'https://picsum.photos/id/1015/800/450',
    videoUrl: '#'
  };

  ngOnInit(): void {
    AOS.init({
      duration: 800, // animation duration in ms
      once: true,    // animate only once
    });

    // 🔑 subscribe to login & admin state
    const loginSub = this.authService.isLoggedIn().subscribe(status => {
      this.isLoggedIn.set(status);
      this.cdr.markForCheck();
    });
    this.subscriptions.add(loginSub);

    const adminSub = this.authService.isAdmin().subscribe(admin => {
      this.isAdmin.set(admin);
      this.cdr.markForCheck();
    });
    this.subscriptions.add(adminSub);

    this.loadServiceTimeAndAddress();
    this.loadServiceImages();

    // =========================
    // ✅ SEO (EAGLES CHURCH)
    // =========================

    const url = "https://www.eagleschurchinternational.org";

    const homeSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Eagles Church International Dortmund - Home",
      "url": url,
      "description":
        "Eagles Church International Dortmund is a vibrant multicultural church in Germany. " +
        "We exist to help people encounter God, grow in discipleship, serve the community, and make an impact through Jesus Christ."
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": url
        }
      ]
    };

    const churchPlaceSchema = {
      "@context": "https://schema.org",
      "@type": "Place",
      "name": "Eagles Church International Dortmund",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Zur Vielfalt 21",
        "postalCode": "44147",
        "addressLocality": "Dortmund",
        "addressCountry": "DE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 51.5136,
        "longitude": 7.4653
      }
    };

    const serviceEventSchema = {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Sunday Worship Service - Eagles Church Dortmund",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "eventStatus": "https://schema.org/EventScheduled",
      "startDate": "2026-07-06T13:00:00+02:00",
      "endDate": "2026-07-06T14:30:00+02:00",
      "location": {
        "@type": "Place",
        "name": "Eagles Church International Dortmund",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Zur Vielfalt 21",
          "postalCode": "44147",
          "addressLocality": "Dortmund",
          "addressCountry": "DE"
        }
      },
      "description": "Weekly bilingual Sunday service in English and German.",
      "organizer": {
        "@type": "Organization",
        "name": "Eagles Church International Dortmund"
      },
      "url": url
    };

    // =========================
    // ✅ CALL YOUR SEO SERVICE
    // =========================

    this.seo.setMeta(
      "Eagles Church International Dortmund | Home",
      "Eagles Church International Dortmund is a multicultural Christian church in Dortmund, Germany. Join us every Sunday for worship, community, and discipleship in English and German.",
      [homeSchema, breadcrumbSchema, churchPlaceSchema, serviceEventSchema],
      url
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  private loadServiceImages(): void {
    this.galleryLoading.set(true);
    this.galleryError.set(null);

    const publishedQuery = query(
      collection(this.fireStore, 'serviceImages'),
      where('isPublished', '==', true)
    );

    const gallerySub = collectionData(publishedQuery, { idField: 'id' }).subscribe({
      next: docs => {
        const published = (docs as ServiceImage[]).filter(item => item.isPublished === true);
        this.serviceImages.set(sortServiceImagesNewestFirst(published));
        this.galleryLoading.set(false);
        this.galleryError.set(null);
        this.cdr.markForCheck();
      },
      error: error => {
        console.error('Error loading service gallery images:', error);
        this.galleryLoading.set(false);
        this.galleryError.set('SERVICE_GALLERY.LOAD_ERROR');
        this.cdr.markForCheck();
      },
    });

    this.subscriptions.add(gallerySub);
  }

  selectGalleryCategory(category: 'ALL' | ServiceImageCategory): void {
    this.selectedGalleryCategory.set(category);
  }

  getCategoryKey(category: string): string {
    return getCategoryTranslationKey(category);
  }

  openLightbox(image: ServiceImage): void {
    this.lightboxImage.set(image);
  }

  closeLightbox(): void {
    this.lightboxImage.set(null);
  }

  nextLightboxImage(event?: Event): void {
    event?.stopPropagation();
    const current = this.lightboxImage();
    const list = this.filteredServiceImages();
    if (!current || list.length <= 1) return;

    const idx = list.findIndex(item => item.id === current.id);
    const nextIdx = idx === -1 ? 0 : (idx + 1) % list.length;
    this.lightboxImage.set(list[nextIdx]);
  }

  prevLightboxImage(event?: Event): void {
    event?.stopPropagation();
    const current = this.lightboxImage();
    const list = this.filteredServiceImages();
    if (!current || list.length <= 1) return;

    const idx = list.findIndex(item => item.id === current.id);
    const prevIdx = idx === -1 ? 0 : (idx - 1 + list.length) % list.length;
    this.lightboxImage.set(list[prevIdx]);
  }

  @HostListener('document:keydown', ['$event'])
  handleLightboxKeydown(event: KeyboardEvent): void {
    if (!this.lightboxImage()) return;

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      this.nextLightboxImage();
    } else if (event.key === 'ArrowLeft') {
      this.prevLightboxImage();
    }
  }
  ngAfterViewInit() {
    const video = this.heroVideo?.nativeElement;

    if (video) {
      video.muted = true;

      setTimeout(() => {
        video.play()
          .then(() => {
            this.isVideoPlaying = true;
            this.cdr.markForCheck();
          })
          .catch(() => {
            this.isVideoPlaying = false;
            this.cdr.markForCheck();
          });
      }, 50);
    }
  }

  async loadServiceTimeAndAddress() {
    try {
      const docRef = doc(this.fireStore, 'churchTimingAddress', 'main');
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        this.serviceTime = data['time'] || this.serviceTime;
        this.serviceAddress = data['address'] || this.serviceAddress;
        this.cdr.detectChanges(); // Update UI
      } else {
        console.log('No church timing document found.');
      }
    } catch (error) {
      console.error('Error loading service info:', error);
    }
  }

  async updateTime() {
    // Use serviceTime from form instead of newTime
    if (this.serviceTime.trim() && this.serviceAddress.trim()) {
      this.showForm = false;

      try {
        const docRef = doc(this.fireStore, 'churchTimingAddress', 'main');
        await setDoc(docRef, {
          time: this.serviceTime,
          address: this.serviceAddress
        });
        console.log('Service time and address updated in Firestore');

        // Reload to update UI if needed
        await this.loadServiceTimeAndAddress();
      } catch (error) {
        console.error('Error updating service info:', error);
      }
      this.newTime = '';
    }
  }
  toggleForm() {
    this.showForm = !this.showForm;
  }


}
