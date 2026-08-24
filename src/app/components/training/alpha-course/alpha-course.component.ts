import {AfterViewInit, Component} from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-alpha-course',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion,
    TranslateModule
  ],
  templateUrl: './alpha-course.component.html',
  styleUrl: './alpha-course.component.scss'
})
export class AlphaCourseComponent implements AfterViewInit {

  phoneNumber = "4915750089448";

  message = `Hello Church Care Team,

I would like to join the Prayer Intercession Team and would love to be part of praying and supporting others.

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
