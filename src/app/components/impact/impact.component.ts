import {ChangeDetectionStrategy, Component, OnDestroy, OnInit} from '@angular/core';
import { RouterLink } from '@angular/router';
import {CommonModule} from '@angular/common';
import {ChurchInfoService} from '../../services/church-info.service';
import {SeoServiceService} from '../../services/seo-service.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-impact',
  templateUrl: './impact.component.html',
  styleUrl: './impact.component.scss',
  imports: [CommonModule, TranslateModule],
})
export class ImpactComponent implements OnInit, OnDestroy  {

  localImages = [ '/eagles_19.jpg', '/eagles_16.jpg', 'eagles_17.jpg', 'eagles_18.jpg','eagles_oldpeople_1.jpeg','eagles_oldpeople_2.jpeg','eagles_oldpeople_3.jpeg','eagles_oldpeople_4.jpeg' ];
  globalImages = [ '/eagles_4.jpg', '/eagles_6.jpg', 'eagles_8.jpg', 'eagles_13.jpg' ];

  verses: string[] = [ "IMPACTPAGE.VERSE_1", "IMPACTPAGE.VERSE_2", "IMPACTPAGE.VERSE_3", "IMPACTPAGE.VERSE_4", "IMPACTPAGE.VERSE_5", "IMPACTPAGE.VERSE_6", "IMPACTPAGE.VERSE_7", "IMPACTPAGE.VERSE_8", "IMPACTPAGE.VERSE_9", "IMPACTPAGE.VERSE_10" ];

  currentVerse: string = "";
  intervalId: any;
  fadeIn = false;

  constructor(
    private churchInfoService: ChurchInfoService,
    private seo: SeoServiceService
  ) {}

  ngOnInit() {
    this.changeVerse();
    this.intervalId = setInterval(() => {
      this.changeVerse();
    }, 5000);

    const impactSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "url": "https://eagles-international-dortmund.vercel.app/impact",
      "name": "Impact - Eagles Church Dortmund",
      "description": "Discover the local and global impact of Eagles Church International Dortmund through community outreach, missions, and serving initiatives."
    };

    this.seo.setMeta(
      'Impact | Eagles Church Dortmund',
      'Discover the local and global impact of Eagles Church International Dortmund through community outreach, missions, and serving initiatives.',
      impactSchema,
      'https://eagles-international-dortmund.vercel.app/impact'
    );
  }

  changeVerse() {
    const randomIndex = Math.floor(Math.random() * this.verses.length);
    this.currentVerse = this.verses[randomIndex];

    this.fadeIn = false;
    setTimeout(() => {
      this.fadeIn = true;
    }, 50);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
