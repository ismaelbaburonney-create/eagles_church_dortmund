import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ConnectComponent } from './components/connect/connect.component';
import { AboutComponent } from './components/about/about.component';
import { NextStepsComponent } from './components/next-steps/next-steps.component';
import { EventsComponent } from './components/events/events.component';
import { WatchComponent } from './components/watch/watch.component';
import { ImpactComponent } from './components/impact/impact.component';
import { GiveComponent } from './components/give/give.component';
import {KidsComponent} from './components/home/kids/kids.component';
import {StudentsComponent} from './components/home/students/students.component';
import {SmallGroupsComponent} from './components/home/small-groups/small-groups.component';

export const APP_ROUTES: Routes = [
  { path: '', component: HomeComponent },
  {path :'kids', component:KidsComponent},
  {path :'students', component:StudentsComponent},
  {path :'small-groups', component:SmallGroupsComponent},
  { path:'about', loadChildren:() =>       import('./components/about/about.module').then(m => m.AboutModule)
  },
  // Placeholder routes for the About submenu
  { path: 'connect', component: ConnectComponent },
  // Placeholder routes for the Connect submenu
  { path: 'connect/bible-studies', component: ConnectComponent },
  { path: 'connect/ministries', component: ConnectComponent },
  { path: 'connect/prayer', component: ConnectComponent },
  { path: 'connect/teams', component: ConnectComponent },

  { path: 'next-steps', component: NextStepsComponent },
  { path: 'events', component: EventsComponent },
  // Placeholder routes for the Events submenu
  { path: 'events/sabbath-service', component: EventsComponent },
  { path: 'events/holy-communion', component: EventsComponent },
  { path: 'events/baptism', component: EventsComponent },
  { path: 'events/child-dedication', component: EventsComponent },
  { path: 'events/foot-washing', component: EventsComponent },
  { path: 'events/membership', component: EventsComponent },
  { path: 'impact', component: ImpactComponent },
  { path: 'give', component: GiveComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
