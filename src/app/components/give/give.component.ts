import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  signal,
} from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
} from '@angular/material/expansion';
import { CommonModule } from '@angular/common';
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
  ],
})
export class GiveComponent implements OnInit {
  readonly panelOpenState = signal(false);
  readonly zoomedImage = signal<{ src: string; alt: string } | null>(null);
  readonly gofundmeUrl = 'https://gofund.me/0824c3bbd';

  bankDetailsImage: string | null = null;
  paypalImage: string | null = null;
  buildingProjectImage: string | null = null;

  async ngOnInit() {
    this.bankDetailsImage = './donation_eagles_1.png';
    this.paypalImage = './donation_eagles_2.png';
    this.buildingProjectImage = './eagles_building_project.jpg';
  }

  /** Open an image in an accessible in-page zoom modal. */
  openImage(imageUrl: string | null, alt = 'Donation Details') {
    if (!imageUrl) return;
    this.zoomedImage.set({ src: imageUrl, alt });
  }

  closeZoomedImage() {
    this.zoomedImage.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey() {
    if (this.zoomedImage()) {
      this.closeZoomedImage();
    }
  }
}
