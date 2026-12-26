import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ImpactComponent } from './components/impact/impact.component';
import { GiveComponent } from './components/give/give.component';
import {KidsComponent} from './components/home/kids/kids.component';
import {StudentsComponent} from './components/home/students/students.component';
import {SmallGroupsComponent} from './components/home/small-groups/small-groups.component';
import {ContactUsComponent} from './components/contact-us/contact-us.component';
import {LoginComponent} from './login/login.component';
import {SignUpComponent} from './sign-up/sign-up.component';
import {PrivacyPolicyComponent} from './privacy-policy/privacy-policy.component';
import {ImpressumComponent} from './impressum/impressum.component';
import {PageNotFoundComponent} from './components/page-not-found/page-not-found.component';
import {ServiceImageManagementComponent} from './components/admin/service-image-management/service-image-management.component';
import {adminGuard} from './guards/admin.guard';

const SITE_NAME = 'Eagles Church Dortmund';

export const APP_ROUTES: Routes = [
  { path: 'home', component: HomeComponent, title: `Home | ${SITE_NAME}` },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'kids', component: KidsComponent, title: `Kids | ${SITE_NAME}` },
  { path: 'students', component: StudentsComponent, title: `Students | ${SITE_NAME}` },
  { path: 'small-groups', component: SmallGroupsComponent, title: `Small Groups | ${SITE_NAME}` },
  {
    path: 'about',
    loadChildren: () => import('./components/about/about.module').then(m => m.AboutModule),
    title: `About Us | ${SITE_NAME}`
  },
  {
    path: 'events',
    loadChildren: () => import('./components/events/events.module').then(m => m.EventsModule),
    title: `Events | ${SITE_NAME}`
  },
  {
    path: 'connect',
    loadChildren: () => import('./components/connect/connect.module').then(m => m.ConnectModule),
    title: `Connect | ${SITE_NAME}`
  },
  {
    path: 'care',
    loadChildren: () => import('./components/care/care.module').then(m => m.CareModule),
    title: `Care | ${SITE_NAME}`
  },
  {
    path: 'training',
    loadChildren: () => import('./components/training/training.module').then(m => m.TrainingModule),
    title: `Training | ${SITE_NAME}`
  },
  { path: 'impact', component: ImpactComponent, title: `Impact | ${SITE_NAME}` },
  { path: 'give', component: GiveComponent, title: `Give | ${SITE_NAME}` },
  { path: 'contact', component: ContactUsComponent, title: `Contact Us | ${SITE_NAME}` },
  { path: 'login', component: LoginComponent, title: `Login | ${SITE_NAME}` },
  { path: 'sign-up', component: SignUpComponent, title: `Sign Up | ${SITE_NAME}` },
  { path: 'privacy-policy', component: PrivacyPolicyComponent, title: `Privacy Policy | ${SITE_NAME}` },
  { path: 'impressum', component: ImpressumComponent, title: `Impressum | ${SITE_NAME}` },
  {
    path: 'admin/service-images',
    component: ServiceImageManagementComponent,
    canActivate: [adminGuard],
    title: `Service Gallery Admin | ${SITE_NAME}`
  },
  { path: '**', component: PageNotFoundComponent, title: `Page Not Found | ${SITE_NAME}` }
];
