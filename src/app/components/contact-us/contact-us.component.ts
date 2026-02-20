import { Component } from '@angular/core';
import {SeoServiceService} from '../../services/seo-service.service';
import {ChurchInfoService} from '../../services/church-info.service';

@Component({
  selector: 'app-contact-us',
  imports: [],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
export class ContactUsComponent {


  email1 ="eagleschurchint@yahoo.com";
  email2 ="eagleschurchint@yahoo.com";

  phone1="+44-7883505914";
  phone2="+49-15730134105";

  address =" Zur Vielfalt 21, 44147, Dortmund"
  facebookLink ="https://www.facebook.com/EaglesChurchDortmund"


  serviceTime = '1:00 PM';
  churchName = "Eagles International Church, Dortmund "
  serviceAddress = ' Zur Vielfalt 21, 44147, Dortmund, Germany';
  constructor(private churchInfoService: ChurchInfoService,
              private seo: SeoServiceService
  ) {}

  ngOnInit() {
    const contactWebPage = {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "url": "https://www.herne-international-sda.de/contact",
      "name": "Contact Us - Eagles International Church, Dortmund",
      "description": "Contact Eagles International Church, Dortmund,  via email, phone, or visit us at our location."
    };

    const contactBreadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.herne-international-sda.de/" },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://www.herne-international-sda.de/contact" }
      ]
    };

    this.seo.setMeta(
      'Contact | Eagles International Church, Dortmund',
      'Contact Eagles International Church, Dortmund via email, phone, or visit us at our location.',
      [contactWebPage, contactBreadcrumb],
      'https://www.herne-international-sda.de/contactt'
    );
  }


}
