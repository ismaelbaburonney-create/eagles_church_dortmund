import {AfterViewInit, Component, OnDestroy, OnInit} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import { Directive, ElementRef } from '@angular/core';
import {ChurchInfoService} from '../../../services/church-info.service';
import {SeoServiceService} from '../../../services/seo-service.service';
import {CommonModule} from '@angular/common';
import { ChangeDetectorRef, NgZone } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-church-staff',
  imports: [CommonModule, TranslateModule],
  templateUrl: './church-staff.component.html',
  styleUrls: ['./church-staff.component.scss'] // <-- fixed here
})
export class ChurchStaffComponent implements AfterViewInit, OnInit, OnDestroy {
  safeVideoUrl: SafeResourceUrl;
  verses: string[] = [
    "STAFF.VERSE_1",
    "STAFF.VERSE_2",
    "STAFF.VERSE_3",
    "STAFF.VERSE_4",
    "STAFF.VERSE_5",
    "STAFF.VERSE_6",
    "STAFF.VERSE_7",
    "STAFF.VERSE_8",
    "STAFF.VERSE_9",
    "STAFF.VERSE_10"
  ];
  currentVerse: string = '';
  fadeIn = false;
  intervalId: any;

  constructor(private sanitizer: DomSanitizer, private el: ElementRef,
              private cd: ChangeDetectorRef,
              private ngZone: NgZone) {
    // const videoUrl = 'https://www.youtube.com/embed/RywLJEI8d2I';
    const videoUrl = "https://www.youtube.com/embed/yc38f1LcdZg";

    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
  }

  ngOnInit() {
    // Show first verse immediately
    this.currentVerse = this.verses[Math.floor(Math.random() * this.verses.length)];
    this.fadeIn = true;

    // Use NgZone.run to make sure Angular detects changes
    this.ngZone.runOutsideAngular(() => {
      this.intervalId = setInterval(() => {
        this.ngZone.run(() => this.changeVerse());
      }, 5000);
    });
  }

  changeVerse() {
    this.fadeIn = false;

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * this.verses.length);
      this.currentVerse = this.verses[randomIndex];
      this.fadeIn = true;
      this.cd.markForCheck(); // ensure Angular updates the DOM
    }, 500);
  }


  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  ngAfterViewInit() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const cards = this.el.nativeElement.querySelectorAll('.disciple-card');
          cards.forEach((card: HTMLElement, index: number) => {
            card.style.animationDelay = `${index * 0.4}s`;
            card.classList.add('fade-in-up');
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.2 });
    observer.observe(this.el.nativeElement);
  }
}
