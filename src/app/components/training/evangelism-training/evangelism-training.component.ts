import {AfterViewInit, Component} from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
@Component({
  selector: 'app-evangelism-training',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion
  ],
  templateUrl: './evangelism-training.component.html',
  styleUrl: './evangelism-training.component.scss'
})
export class EvangelismTrainingComponent implements AfterViewInit {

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
