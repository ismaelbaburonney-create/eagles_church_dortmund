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

  localImages = [ '/eagles_19.jpg', '/eagles_16.jpg', 'eagles_17.jpg', 'eagles_18.jpg','eagles_oldpeople_1.jpeg','eagles_oldpeople_2.jpeg','eagles_oldpeople_3.jpeg','eagles_oldpeople_4.jpeg' ];
  globalImages = [ '/eagles_4.jpg', '/eagles_6.jpg', 'eagles_8.jpg', 'eagles_13.jpg' ];


}
