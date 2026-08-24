import {AfterViewInit, Component} from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {TranslateModule} from '@ngx-translate/core';
@Component({
  selector: 'app-evangelism-training',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion,
    TranslateModule
  ],
  templateUrl: './evangelism-training.component.html',
  styleUrl: './evangelism-training.component.scss'
})
export class EvangelismTrainingComponent implements AfterViewInit {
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
          observer.unobserve(entry.target); // animate once
        }
      });
    }, { threshold: 0.3 });

    images.forEach(image => observer.observe(image));
  }

}
