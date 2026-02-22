import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import { RouterLink } from '@angular/router';
import { AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import {CommonModule, NgIf, NgStyle} from '@angular/common';
import * as AOS from 'aos';
import 'aos/dist/aos.css';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, NgStyle, NgIf, CommonModule],
})
export class HomeComponent implements AfterViewInit, OnInit {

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
  }
  ngAfterViewInit() {
    const video = this.heroVideo?.nativeElement;
    if (video) {
      video.muted = true; // MUST be muted for autoplay
      video
        .play()
        .then(() => {
          this.isVideoPlaying = true; // video is playing
        })
        .catch(err => {
          console.warn('Autoplay failed, showing fallback image', err);
          this.isVideoPlaying = false; // show fallback image
        });
    } else {
      this.isVideoPlaying = false;
    }
  }
}
