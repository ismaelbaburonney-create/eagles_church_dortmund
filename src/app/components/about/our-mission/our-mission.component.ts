import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-our-mission',
  imports: [CommonModule],
  templateUrl: './our-mission.component.html',
  styleUrl: './our-mission.component.scss'
})
export class OurMissionComponent {

  values = [ { title: 'Love God', points: [ 'We have intimacy with the Holy Spirit', 'Our love for God defines our character', 'Our love for God fuels our calling' ] }, { title: 'Love People', points: [ 'We see people as they could be', 'We say what we see in others', 'We intentionally develop people' ] }, { title: 'Pursue Excellence', points: [ 'We do all things well', 'We do it before we are asked', 'We do more than is expected' ] }, { title: 'Be Life-Giving', points: [ 'We are servants', 'We choose positivity', 'We are faith-filled' ] } ];

}
