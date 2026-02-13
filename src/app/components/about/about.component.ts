import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {RouterOutlet} from '@angular/router';



@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet
  ]
})
export class AboutComponent {
}
