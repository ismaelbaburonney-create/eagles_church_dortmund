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
import {AddNewEventsComponent} from './add-new-events/add-new-events.component';
import {UpdateUpcomingEventCardComponent} from './update-upcoming-event-card/update-upcoming-event-card.component';
import {AuthGuard} from '@angular/fire/auth-guard';

const routes = [
  { path:'', component: EventsComponent, children:[
      { path: 'add-events', component: AddNewEventsComponent, canActivate: [AuthGuard] },
      { path: 'upcoming-events', component: UpcomingEventsComponent },
      {path:'update-upcoming-events/:id',component: UpdateUpcomingEventCardComponent},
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
