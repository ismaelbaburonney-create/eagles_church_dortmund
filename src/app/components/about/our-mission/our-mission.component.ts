import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-our-mission',
  imports: [CommonModule, TranslateModule],
  templateUrl: './our-mission.component.html',
  styleUrl: './our-mission.component.scss'
})
export class OurMissionComponent {

  values = [ { title: 'MISSION.VALUE_LOVE_GOD_TITLE', points: [ 'MISSION.VALUE_LOVE_GOD_P1', 'MISSION.VALUE_LOVE_GOD_P2', 'MISSION.VALUE_LOVE_GOD_P3' ] }, { title: 'MISSION.VALUE_LOVE_PEOPLE_TITLE', points: [ 'MISSION.VALUE_LOVE_PEOPLE_P1', 'MISSION.VALUE_LOVE_PEOPLE_P2', 'MISSION.VALUE_LOVE_PEOPLE_P3' ] }, { title: 'MISSION.VALUE_PURSUE_EXCELLENCE_TITLE', points: [ 'MISSION.VALUE_PURSUE_EXCELLENCE_P1', 'MISSION.VALUE_PURSUE_EXCELLENCE_P2', 'MISSION.VALUE_PURSUE_EXCELLENCE_P3' ] }, { title: 'MISSION.VALUE_BE_LIFE_GIVING_TITLE', points: [ 'MISSION.VALUE_BE_LIFE_GIVING_P1', 'MISSION.VALUE_BE_LIFE_GIVING_P2', 'MISSION.VALUE_BE_LIFE_GIVING_P3' ] } ];

}
