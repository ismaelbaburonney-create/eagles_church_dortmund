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


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, NgStyle, NgIf, CommonModule, FormsModule],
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
              private sanitizer: DomSanitizer


  ) {
    const videoUrl = "https://www.youtube.com/embed/yc38f1LcdZg";

    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
  }

  isVideoPlaying = true; // default true, fallback if autoplay fails

  @ViewChild('heroVideo') heroVideo!: ElementRef<HTMLVideoElement>;

  churchLocation = "zur vielfalt 21, 44147, Dortmund"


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
