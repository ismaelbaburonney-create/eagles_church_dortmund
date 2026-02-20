// about.module.ts
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {EventsComponent} from './events.component';
import {BaptismComponent} from './baptism/baptism.component';
import {UpcomingEventsComponent} from './upcoming-events/upcoming-events.component';
import {SundayServiceComponent} from './sunday-service/sunday-service.component';
import {HolyCommunionComponent} from './holy-communion/holy-communion.component';
import {ChildDedicationComponent} from './child-dedication/child-dedication.component';
import {PrayerOilAnnointingComponent} from './prayer-oil-annointing/prayer-oil-annointing.component';
import {CommonModule} from '@angular/common';

const routes = [
  { path:'', component: EventsComponent, children:[
      { path: 'upcoming-events', component: UpcomingEventsComponent },
      { path: 'sunday-service', component: SundayServiceComponent },
      { path: 'holy-communion', component: HolyCommunionComponent },
      { path: 'baptism', component: BaptismComponent },
      { path: 'child-dedication', component: ChildDedicationComponent },
      { path: 'prayer-oil', component: PrayerOilAnnointingComponent },
    ]}
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule ]
})
export class EventsModule {}
