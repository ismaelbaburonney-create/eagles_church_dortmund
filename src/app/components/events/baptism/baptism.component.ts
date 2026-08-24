import { Component, AfterViewInit } from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {TranslateModule} from '@ngx-translate/core';
@Component({
  selector: 'app-baptism',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion,
    TranslateModule
  ],
  templateUrl: './baptism.component.html',
  styleUrl: './baptism.component.scss',

})
export class BaptismComponent implements AfterViewInit {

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
