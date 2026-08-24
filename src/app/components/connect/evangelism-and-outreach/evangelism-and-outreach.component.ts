import { Component, AfterViewInit } from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-evangelism-and-outreach',
  standalone: true,
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion,
    TranslateModule
  ],
  templateUrl: './evangelism-and-outreach.component.html',
  styleUrl: './evangelism-and-outreach.component.scss',
})
export class EvangelismAndOutreachComponent implements AfterViewInit {
  phoneNumber = "4915750089448";


  message = `Hello Church Outreach and Evangelism Team,

I would like to join the Outreach and Evangelism training and would love to be part of this group.

Please let me know the next steps and how I can get involved.

Thank you.`;

  get whatsappLink(): string {
    return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(this.message)}`;
  }

  ngAfterViewInit(): void {
    const images = document.querySelectorAll('.reveal-image');

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    images.forEach(image => observer.observe(image));
  }

}
