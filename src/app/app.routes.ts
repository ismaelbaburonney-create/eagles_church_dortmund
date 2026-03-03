import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ImpactComponent } from './components/impact/impact.component';
import { GiveComponent } from './components/give/give.component';
import {KidsComponent} from './components/home/kids/kids.component';
import {StudentsComponent} from './components/home/students/students.component';
import {SmallGroupsComponent} from './components/home/small-groups/small-groups.component';
import {ContactUsComponent} from './components/contact-us/contact-us.component';

export const APP_ROUTES: Routes = [
  { path: '', component: HomeComponent },
  {path :'kids', component:KidsComponent},
  {path :'students', component:StudentsComponent},
  {path :'small-groups', component:SmallGroupsComponent},
  { path:'about', loadChildren:() =>       import('./components/about/about.module').then(m => m.AboutModule)
  },
  { path:'events', loadChildren:() =>       import('./components/events/events.module').then(m => m.EventsModule)
  },
  { path:'connect', loadChildren:() =>       import('./components/connect/connect.module').then(m => m.ConnectModule)
  },

  { path:'care', loadChildren:() =>       import('./components/care/care.module').then(m => m.CareModule)
  },

  { path:'training', loadChildren:() =>       import('./components/training/training.module').then(m => m.TrainingModule)
  },


  { path: 'impact', component: ImpactComponent },
  { path: 'give', component: GiveComponent },
  { path: 'contact', component: ContactUsComponent },

  { path: '**', redirectTo: '', pathMatch: 'full' }
];
