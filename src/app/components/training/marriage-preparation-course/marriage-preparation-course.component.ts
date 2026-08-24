import {AfterViewInit, Component} from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-marriage-preparation-course',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion,
    TranslateModule
  ],
  templateUrl: './marriage-preparation-course.component.html',
  styleUrl: './marriage-preparation-course.component.scss'
})
export class MarriagePreparationCourseComponent implements AfterViewInit {

  email = "eagleschurchint@yahoo.com";
  marriageTeamPhone = "4915750089448";


  message = `Hello Marriage Ministry Team,

I would like to register for the Marriage Preparation Class.

Name:
Partner Name:
Preferred Contact Number:
Preferred Start Date:

Thank you.`;

  get whatsappLink(): string {
    return `https://wa.me/${this.marriageTeamPhone}?text=${encodeURIComponent(this.message)}`;
  }

  get emailLink(): string {
    return `mailto:${this.email}?subject=Marriage Preparation Class&body=${encodeURIComponent(this.message)}`;
  }

  ngAfterViewInit(): void {
    const images = document.querySelectorAll('.reveal-image');

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // animate only once
        }
      });
    }, { threshold: 0.3 });

    images.forEach(image => observer.observe(image));
  }


}
