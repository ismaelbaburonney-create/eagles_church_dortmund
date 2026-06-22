// about.module.ts
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AboutComponent } from './about.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { OurPastorComponent } from './our-pastor/our-pastor.component';
import { FaithStatementComponent } from './faith-statement/faith-statement.component';
import { HistoryComponent } from './history/history.component';
import { ChurchStaffComponent } from './church-staff/church-staff.component';
import { GalleryComponent } from './gallery/gallery.component';
import {OurMissionComponent} from './our-mission/our-mission.component';
import {LocationComponent} from './location/location.component';

const routes = [
  { path:'', component: AboutComponent, children:[
      { path: 'about-us', component: AboutUsComponent },
      { path: 'our-pastor', component: OurPastorComponent },
      { path: 'our-mission', component: OurMissionComponent },
      { path: 'faith-statement', component: FaithStatementComponent },
      { path: 'history', component: HistoryComponent },
      { path: 'church-staff', component: ChurchStaffComponent },
      { path: 'gallery', component: GalleryComponent },
      {path:'location', component: LocationComponent}
    ]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AboutModule {}
