import { Component, OnInit, OnDestroy } from '@angular/core';
import { SeoServiceService } from '../../services/seo-service.service';
import { ChurchInfoService } from '../../services/church-info.service';
import {exhaustMap} from 'rxjs';

@Component({
  selector: 'app-contact-us',
  imports: [],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
export class ContactUsComponent implements OnInit, OnDestroy {

  verses: string[] = [
    "How good and pleasant it is when God’s people live together in unity. — Psalm 133:1",
    "Do nothing out of selfish ambition or vain conceit. Rather, in humility value others above yourselves. — Philippians 2:3",
    "Now you are the body of Christ, and each one of you is a part of it. — 1 Corinthians 12:27",
    "Carry each other’s burdens, and in this way you will fulfill the law of Christ. — Galatians 6:2",
    "Each of you should use whatever gift you have received to serve others. — 1 Peter 4:10",
    "Let us consider how we may spur one another on toward love and good deeds. — Hebrews 10:24",
    "From Him the whole body grows and builds itself up in love, as each part does its work. — Ephesians 4:16",
    "Serve one another humbly in love. — Galatians 5:13",
    "Let all things be done for building up the church. — 1 Corinthians 14:26",
    "Go and make disciples of all nations. — Matthew 28:19"
  ];

  emailId1 ="eagleschurchint@yahoo.com";
  emaildId2="geraldyankey@hotmail.com";
  phoneNumber1 ="+49-15730134105";
  phoneNumber2 ="015750089448";
  phoneNumber3 ="015167260868";
  phoneNumber4 ="017682310573";
  phoneNumber5 ="015214292846";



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

  protected readonly exhaustMap = exhaustMap;
}
