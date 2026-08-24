import { AfterViewInit, Component } from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-hospital-visitation',
  standalone: true,
  imports: [
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    CommonModule,
    TranslateModule
  ],
  templateUrl: './hospital-visitation.component.html',
  styleUrl: './hospital-visitation.component.scss'
})
export class HospitalVisitationComponent implements AfterViewInit {

  phoneNumber = "4915750089448";
  phoneNumber2 = "+49-15730134105";
  phoneNumber3 = "015167260868";
  phoneNumber4 = "017682310573";
  phoneNumber5 = "015214292846";

  email = "eagleschurchint@yahoo.com";

  message = `Hello Church Care Team,

I would like to request a hospital visit.

Patient Name:
Hospital:
Room Number:
Preferred Visiting Time:

Thank you.`;

  get whatsappLink(): string {
    return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(this.message)}`;
  }

  get emailLink(): string {
    return `mailto:${this.email}?subject=Hospital Visitation Request&body=${encodeURIComponent(this.message)}`;
  }

  contacts = [
    { name: 'HOSPITAL.TEAM_1', phone: this.phoneNumber },
    { name: 'HOSPITAL.TEAM_2', phone: this.phoneNumber2 },
    { name: 'HOSPITAL.TEAM_3', phone: this.phoneNumber3 },
    { name: 'HOSPITAL.TEAM_4', phone: this.phoneNumber4 },
    { name: 'HOSPITAL.TEAM_5', phone: this.phoneNumber5 }
  ];

  getWhatsappLink(phone: string): string {
    const cleaned = phone.replace(/[^\d]/g, '');
    return `https://wa.me/${cleaned}?text=${encodeURIComponent(this.message)}`;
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
