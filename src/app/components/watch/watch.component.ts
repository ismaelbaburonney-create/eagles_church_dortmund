import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {CommonModule} from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

interface Sermon {
  title: string;
  series: string;
  speaker: string;
  date: string;
  imageUrl: string;
  videoUrl: string;
}

@Component({
  selector: 'app-watch',
  templateUrl: './watch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ CommonModule, TranslateModule],
})
export class WatchComponent {
  sermons: Sermon[] = [
    {
      title: 'WATCH.SERMON_1_TITLE',
      series: 'WATCH.SERMON_1_SERIES',
      speaker: 'John Doe',
      date: 'WATCH.SERMON_1_DATE',
      imageUrl: 'https://picsum.photos/id/1015/800/450',
      videoUrl: '#',
    },
    {
      title: 'WATCH.SERMON_2_TITLE',
      series: 'WATCH.SERMON_2_SERIES',
      speaker: 'John Doe',
      date: 'WATCH.SERMON_2_DATE',
      imageUrl: 'https://picsum.photos/id/1016/800/450',
      videoUrl: '#',
    },
    {
      title: 'WATCH.SERMON_3_TITLE',
      series: 'WATCH.SERMON_3_SERIES',
      speaker: 'Jane Smith',
      date: 'WATCH.SERMON_3_DATE',
      imageUrl: 'https://picsum.photos/id/1018/800/450',
      videoUrl: '#',
    },
    {
      title: 'WATCH.SERMON_4_TITLE',
      series: 'WATCH.SERMON_4_SERIES',
      speaker: 'John Doe',
      date: 'WATCH.SERMON_4_DATE',
      imageUrl: 'https://picsum.photos/id/1019/800/450',
      videoUrl: '#',
    },
     {
      title: 'WATCH.SERMON_5_TITLE',
      series: 'WATCH.SERMON_5_SERIES',
      speaker: 'Peter Jones',
      date: 'WATCH.SERMON_5_DATE',
      imageUrl: 'https://picsum.photos/id/1021/800/450',
      videoUrl: '#',
    },
    {
      title: 'WATCH.SERMON_6_TITLE',
      series: 'WATCH.SERMON_6_SERIES',
      speaker: 'John Doe',
      date: 'WATCH.SERMON_6_DATE',
      imageUrl: 'https://picsum.photos/id/1022/800/450',
      videoUrl: '#',
    },
  ];

  latestSermon = this.sermons[0];
  previousSermons = this.sermons.slice(1);
}
