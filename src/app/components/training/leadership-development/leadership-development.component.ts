import {AfterViewInit, Component} from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-leadership-development',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion,
    TranslateModule
  ],
  templateUrl: './leadership-development.component.html',
  styleUrl: './leadership-development.component.scss'
})
export class LeadershipDevelopmentComponent implements AfterViewInit {

  phoneNumber = "4915750089448";

  message = `Hello Church Leadership Development Team,

I would like to join the Leadership Development training and would love to grow and develop my leadership skills as part of this program.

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
          observer.unobserve(entry.target); // animate only once
        }
      });
    }, { threshold: 0.3 });

    images.forEach(image => observer.observe(image));
  }


}
