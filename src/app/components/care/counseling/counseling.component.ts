import {AfterViewInit, Component} from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-counseling',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion,
    TranslateModule
  ],
  templateUrl: './counseling.component.html',
  styleUrl: './counseling.component.scss'
})
export class CounselingComponent implements AfterViewInit {


  whatsappNumber = "4915750089448"; // Marriage/Counseling Team WhatsApp
  email = "eagleschurchint@yahoo.com";

  message = `Hello Counseling Team,

I have completed the Counseling Request Form and would like to submit it.

Name:
Type of Counseling:
Preferred Contact Method:
Preferred Date/Time:

Thank you.`;

  get whatsappLink(): string {
    const cleaned = this.whatsappNumber.replace(/[^\d]/g, '');
    return `https://wa.me/${cleaned}?text=${encodeURIComponent(this.message)}`;
  }

  get emailLink(): string {
    return `mailto:${this.email}?subject=Counseling Request Form&body=${encodeURIComponent(this.message)}`;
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


