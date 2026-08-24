// Fix: Refactored to use FormGroup and FormControl directly, resolving an injection issue with FormBuilder.
// This approach is more explicit and avoids potential DI misconfigurations.
import {ChangeDetectionStrategy, Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {CommonModule} from '@angular/common';
import {RouterOutlet} from '@angular/router';
import {TranslateModule} from '@ngx-translate/core';
import {SeoServiceService} from '../../services/seo-service.service';

@Component({
  selector: 'app-connect',
  templateUrl: './connect.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Fix: Removed NgClass as it's an outdated pattern.
  imports: [ReactiveFormsModule, CommonModule, RouterOutlet],
})
export class ConnectComponent implements OnInit{

  constructor( private seo: SeoServiceService) {
  }

  contactForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    message: new FormControl('', Validators.required),
  });

  onSubmit(): void {
    if (this.contactForm.valid) {
      console.log('Form Submitted!', this.contactForm.value);
      alert('Thank you for your message! We will get back to you soon.');
      this.contactForm.reset();
    } else {
      this.contactForm.markAllAsTouched();
    }
  }

  ngOnInit(): void {

    const connectWebPage = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "url": "https://eagles-international-dortmund.vercel.app/connect/new-here",
      "name": "Connect - Eagles Church International Dortmund",
      "description": "Connect with Eagles Church International Dortmund. Get involved in our church community, join ministries, request prayer, or speak with our team."
    };

    const connectBreadcrumb = {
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
          "name": "Connect",
          "item": "https://eagles-international-dortmund.vercel.app/connect/new-here"
        }
      ]
    };

    this.seo.setMeta(
      'Connect | Eagles Church International Dortmund',
      'Connect with Eagles Church International Dortmund. Join ministries, request prayer, and become part of our church community.',
      [connectWebPage, connectBreadcrumb],
      'https://eagles-international-dortmund.vercel.app/connect/new-here'
    );

  }
}
