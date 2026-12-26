import {AfterViewInit, ChangeDetectionStrategy, Component, OnInit, signal} from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import {CommonModule} from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-give',
  templateUrl: './give.component.html',
  styleUrl: './give.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatAccordion,
    CommonModule,
    TranslateModule,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
  ]
})
export class GiveComponent implements AfterViewInit, OnInit {
  readonly panelOpenState = signal(false);
  bankDetailsImage: string | null = null;
  paypalImage: string | null = null;
  buildingProjectImage: string | null = null;

  async ngOnInit() {

    this.bankDetailsImage = "./donation_eagles_1.png"
    this.paypalImage = "./donation_eagles_2.png"
    this.buildingProjectImage = "./eagles_building_project.jpg"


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
    }, {threshold: 0.3});

    images.forEach(image => observer.observe(image));
  }

  /** Open an image in a new browser tab. */
  openImage(imageUrl: string | null) {
    if (imageUrl) {
      const newTab = window.open();
      if (newTab) {
        newTab.document.write(`<img src="${imageUrl}" style="width:100%">`);
      }
    }
  }
}
