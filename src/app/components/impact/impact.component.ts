import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-impact',
  templateUrl: './impact.component.html',
  styleUrl: './impact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class ImpactComponent {

  localImages = [ '/eagles_4.jpg', '/eagles_6.jpg', 'eagles_8.jpg', 'eagles_13.jpg' ];
  globalImages = [ '/eagles_4.jpg', '/eagles_6.jpg', 'eagles_8.jpg', 'eagles_13.jpg' ];
}
