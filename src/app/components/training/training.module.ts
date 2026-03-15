// training.module.ts
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {TrainingComponent} from './training.component';
import {WaterBaptismClassComponent} from './water-baptism-class/water-baptism-class.component';
import {MusicClassComponent} from './music-class/music-class.component';
import {LeadershipDevelopmentComponent} from './leadership-development/leadership-development.component';
import {MarriagePreparationCourseComponent} from './marriage-preparation-course/marriage-preparation-course.component';
import {AlphaCourseComponent} from './alpha-course/alpha-course.component';
import {EvangelismTrainingComponent} from './evangelism-training/evangelism-training.component';
import {PrayerTrainingComponent} from './prayer-training/prayer-training.component';



const routes = [
  { path:'', component: TrainingComponent, children:[
      { path: 'water-baptism-class', component: WaterBaptismClassComponent },
      { path: 'music-class', component: MusicClassComponent },
      { path: 'leadership-development', component: LeadershipDevelopmentComponent },
      { path: 'marriage-preparation', component: MarriagePreparationCourseComponent },
      { path: 'alpha-course', component: AlphaCourseComponent },
      { path: 'evangelism-training', component: EvangelismTrainingComponent },
      { path: 'prayer-training', component: PrayerTrainingComponent },



    ]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TrainingModule {}
