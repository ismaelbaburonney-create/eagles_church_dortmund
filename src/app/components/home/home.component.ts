import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, signal} from '@angular/core';
import { RouterLink } from '@angular/router';
import { AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import {CommonModule, NgIf, NgStyle} from '@angular/common';
import * as AOS from 'aos';
import 'aos/dist/aos.css';
import {doc, Firestore, getDoc, setDoc} from '@angular/fire/firestore';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../../services/auth.service';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {SeoService} from '../../services/seo.service';
import {TranslateModule} from '@ngx-translate/core';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, NgStyle, NgIf, CommonModule, FormsModule, TranslateModule],
})
export class HomeComponent implements AfterViewInit, OnInit {

  showForm = false;
  newTime = '';
  serviceTime = '1:00 PM';
  // **New dynamic fields**
  serviceAddress = 'Zur vielfalt 21 , 44147 Dortmund\n';
  isLoggedIn = signal(false);
  currentVerse: string = '';
  fadeIn = false;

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

    // 🔑 subscribe to login state


    this.authService.isLoggedIn().subscribe(status => {
      this.isLoggedIn.set(status);
    });


    AOS.init({
      duration: 800,
      once: true,
    });

    this.authService.isLoggedIn().subscribe(status => {
      this.isLoggedIn.set(status);
    });

    this.loadServiceTimeAndAddress();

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


    this.loadServiceTimeAndAddress();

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
