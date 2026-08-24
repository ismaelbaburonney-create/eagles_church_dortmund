import {ChangeDetectionStrategy, Component, OnInit, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {SeoServiceService} from '../../services/seo-service.service';
import { TranslateModule } from '@ngx-translate/core';



@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    TranslateModule
  ]
})
export class AboutComponent implements OnInit{

  constructor(    private seo: SeoServiceService
  ) {
  }

  ngOnInit(): void {

    const aboutWebPage = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "url": "https://eagles-international-dortmund.vercel.app/home",
      "name": "About - Eagles Church International Dortmund",
      "description": "Learn more about Eagles Church International Dortmund, our vision, mission, and community dedicated to worship, discipleship, and spiritual growth."
    };

    const aboutBreadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://eagles-international-dortmund.vercel.app/home"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About",
          "item": "https://eagles-international-dortmund.vercel.app/about/about-us"
        }
      ]
    };

    this.seo.setMeta(
      'About | Eagles Church International Dortmund',
      'Learn more about Eagles Church International Dortmund, our vision, mission, and community focused on worship, discipleship, and spiritual growth.',
      [aboutWebPage, aboutBreadcrumb],
      'https://eagles-international-dortmund.vercel.app/about/about-us'
    );
    }
}
