// care.module.ts
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {CareComponent} from './care.component';
import {MentalHealthComponent} from './mental-health/mental-health.component';
import {MemorialServicesComponent} from './memorial-services/memorial-services.component';
import {HospitalVisitationComponent} from './hospital-visitation/hospital-visitation.component';
import {GriefSupportComponent} from './grief-support/grief-support.component';
import {CounselingComponent} from './counseling/counseling.component';


const routes = [
  { path:'', component: CareComponent, children:[
      {path:'counselling', component: CounselingComponent},
      { path: 'grief-support', component: GriefSupportComponent },
      { path: 'hospital-visitation', component: HospitalVisitationComponent },
      { path: 'memorial-service', component: MemorialServicesComponent },
      { path: 'mental-service', component: MentalHealthComponent },
    ]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CareModule {}
