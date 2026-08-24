import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import {RouterLink, RouterOutlet} from '@angular/router';
import {CommonModule} from '@angular/common';
import {SeoServiceService} from '../../services/seo-service.service';
import {TranslateModule} from '@ngx-translate/core';



@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterOutlet, TranslateModule],
})
export class EventsComponent implements  OnInit {


  constructor(  private seo: SeoServiceService
  ) {
  }

  ngOnInit(): void {

    const eventsWebPage = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "url": "https://eagles-international-dortmund.vercel.app/events/upcoming-events",
      "name": "Events - Eagles Church International Dortmund",
      "description": "Stay updated with upcoming services, Bible studies, prayer meetings, and fellowship events at Eagles Church International Dortmund."
    };

    const eventsBreadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://eagles-international-dortmund.vercel.app/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Events",
          "item": "https://eagles-international-dortmund.vercel.app/events/upcoming-events"
        }
      ]
    };

    this.seo.setMeta(
      'Events | Eagles Church International Dortmund',
      'Discover upcoming worship services, Bible studies, prayer meetings, and fellowship events at Eagles Church International Dortmund.',
      [eventsWebPage, eventsBreadcrumb],
      'https://eagles-international-dortmund.vercel.app/events/upcoming-events'
    );
  }


}
