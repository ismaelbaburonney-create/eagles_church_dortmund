import {AfterViewInit, Component} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import { Directive, ElementRef } from '@angular/core';
@Component({
  selector: 'app-church-staff',
  imports: [],
  templateUrl: './church-staff.component.html',
  styleUrl: './church-staff.component.scss'
})
export class ChurchStaffComponent implements AfterViewInit {

  safeVideoUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer, private el: ElementRef) {
    const videoUrl = 'https://www.youtube.com/embed/RywLJEI8d2I';
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
  }

  ngAfterViewInit(): void { const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { const cards = this.el.nativeElement.querySelectorAll('.disciple-card'); cards.forEach((card: HTMLElement, index: number) => { card.style.animationDelay = `${index * 0.4}s`; card.classList.add('fade-in-up'); }); observer.disconnect(); } }); }, { threshold: 0.2 }); observer.observe(this.el.nativeElement); }
}
