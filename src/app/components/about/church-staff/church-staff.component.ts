import {AfterViewInit, Component, OnDestroy, OnInit} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import { Directive, ElementRef } from '@angular/core';
import {ChurchInfoService} from '../../../services/church-info.service';
import {SeoServiceService} from '../../../services/seo-service.service';
import {CommonModule} from '@angular/common';
import { ChangeDetectorRef, NgZone } from '@angular/core';

@Component({
  selector: 'app-church-staff',
  imports: [CommonModule],
  templateUrl: './church-staff.component.html',
  styleUrls: ['./church-staff.component.scss'] // <-- fixed here
})
export class ChurchStaffComponent implements AfterViewInit, OnInit, OnDestroy {
  safeVideoUrl: SafeResourceUrl;
  verses: string[] = [
    "Let your light shine before others, that they may see your good deeds and glorify your Father in heaven. — Matthew 5:16",
    "Carry each other’s burdens, and in this way you will fulfill the law of Christ. — Galatians 6:2",
    "Each of you should use whatever gift you have received to serve others. — 1 Peter 4:10",
    "Do not forget to do good and to share with others, for with such sacrifices God is pleased. — Hebrews 13:16",
    "Whoever is kind to the poor lends to the Lord, and He will reward them for what they have done. — Proverbs 19:17",
    "The harvest is plentiful but the workers are few. — Matthew 9:37",
    "Let us not love with words or speech but with actions and in truth. — 1 John 3:18",
    "And do not grow weary in doing good, for at the proper time we will reap a harvest. — Galatians 6:9",
    "Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress. — James 1:27",
    "Whatever you did for one of the least of these brothers and sisters of mine, you did for Me. — Matthew 25:40"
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
