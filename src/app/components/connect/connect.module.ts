// connect.module.ts
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {ConnectComponent} from './connect.component';
import {SmallGroupsComponent} from './small-groups/small-groups.component';
import {VolunteerComponent} from './volunteer/volunteer.component';
import {MinistriesComponent} from './ministries/ministries.component';
import {EvangelismAndOutreachComponent} from './evangelism-and-outreach/evangelism-and-outreach.component';
import {NewHereComponent} from './new-here/new-here.component';
import {AddChurchMemberComponent} from './add-church-member/add-church-member.component';
import {ChurchMemberListComponent} from './church-member-list/church-member-list.component';
import {ChurchMembershipComponent} from './church-membership/church-membership.component';


const routes = [
  { path:'', component: ConnectComponent, children:[
      { path: 'new-here', component: NewHereComponent },
      { path: 'small-groups', component: SmallGroupsComponent },
      { path: 'volunteer', component: VolunteerComponent },
      { path: 'ministries', component: MinistriesComponent },
      { path: 'ministries', component: MinistriesComponent },
      {path:'add-church-member',component:AddChurchMemberComponent},
      {path:'church-member-list', component:ChurchMemberListComponent},
      { path: 'evangelism-and-outreach', component: EvangelismAndOutreachComponent },
      {path:'church-membership', component:ChurchMembershipComponent},

    ]}
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConnectModule {}
