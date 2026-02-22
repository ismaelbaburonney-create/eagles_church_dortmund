import {ChangeDetectionStrategy, Component, OnDestroy, OnInit} from '@angular/core';
import { RouterLink } from '@angular/router';
import {CommonModule} from '@angular/common';
import {ChurchInfoService} from '../../services/church-info.service';
import {SeoServiceService} from '../../services/seo-service.service';

@Component({
  selector: 'app-impact',
  templateUrl: './impact.component.html',
  styleUrl: './impact.component.scss',
  imports: [CommonModule],
})
export class ImpactComponent implements OnInit, OnDestroy  {

  localImages = [ '/eagles_19.jpg', '/eagles_16.jpg', 'eagles_17.jpg', 'eagles_18.jpg','eagles_oldpeople_1.jpeg','eagles_oldpeople_2.jpeg','eagles_oldpeople_3.jpeg','eagles_oldpeople_4.jpeg' ];
  globalImages = [ '/eagles_4.jpg', '/eagles_6.jpg', 'eagles_8.jpg', 'eagles_13.jpg' ];

  verses: string[] = [ "Let your light shine before others, that they may see your good deeds and glorify your Father in heaven. — Matthew 5:16", "Carry each other’s burdens, and in this way you will fulfill the law of Christ. — Galatians 6:2", "Each of you should use whatever gift you have received to serve others. — 1 Peter 4:10", "Do not forget to do good and to share with others, for with such sacrifices God is pleased. — Hebrews 13:16", "Whoever is kind to the poor lends to the Lord, and He will reward them for what they have done. — Proverbs 19:17", "The harvest is plentiful but the workers are few. — Matthew 9:37", "Let us not love with words or speech but with actions and in truth. — 1 John 3:18", "And do not grow weary in doing good, for at the proper time we will reap a harvest. — Galatians 6:9", "Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress. — James 1:27", "Whatever you did for one of the least of these brothers and sisters of mine, you did for Me. — Matthew 25:40" ];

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
