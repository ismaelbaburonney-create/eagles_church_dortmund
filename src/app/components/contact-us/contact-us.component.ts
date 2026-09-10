import { Component, OnInit, OnDestroy } from '@angular/core';
import { SeoServiceService } from '../../services/seo-service.service';
import { ChurchInfoService } from '../../services/church-info.service';
import {exhaustMap} from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-contact-us',
  imports: [
    TranslateModule
  ],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
export class ContactUsComponent implements OnInit, OnDestroy {

  verses: string[] = [
    "CONTACT.VERSE_1",
    "CONTACT.VERSE_2",
    "CONTACT.VERSE_3",
    "CONTACT.VERSE_4",
    "CONTACT.VERSE_5",
    "CONTACT.VERSE_6",
    "CONTACT.VERSE_7",
    "CONTACT.VERSE_8",
    "CONTACT.VERSE_9",
    "CONTACT.VERSE_10"
  ];

  emailId0 ="info@eagleschurchinternational.org";
  emailId1 ="eagleschurchdortmund@gmail.com";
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

    const contactSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "url": "https://www.eagleschurchinternational.org/contact",
      "name": "Contact Us - Eagles Church Dortmund",
      "description": "Get in touch with Eagles Church International Dortmund. Reach us by email or phone for prayer, questions, or to connect with our church family."
    };

    this.seo.setMeta(
      'Contact Us | Eagles Church Dortmund',
      'Get in touch with Eagles Church International Dortmund. Reach us by email or phone for prayer, questions, or to connect with our church family.',
      contactSchema,
      'https://www.eagleschurchinternational.org/contact'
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

  protected readonly exhaustMap = exhaustMap;
}
