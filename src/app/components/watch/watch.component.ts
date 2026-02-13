import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {CommonModule} from '@angular/common';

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
  imports: [ CommonModule],
})
export class WatchComponent {
  sermons: Sermon[] = [
    {
      title: 'The Anchor of Hope',
      series: 'Summer Series',
      speaker: 'John Doe',
      date: 'July 21, 2024',
      imageUrl: 'https://picsum.photos/id/1015/800/450',
      videoUrl: '#',
    },
    {
      title: 'Living a Life of Purpose',
      series: 'Summer Series',
      speaker: 'John Doe',
      date: 'July 14, 2024',
      imageUrl: 'https://picsum.photos/id/1016/800/450',
      videoUrl: '#',
    },
    {
      title: 'Unshakable Faith',
      series: 'Summer Series',
      speaker: 'Jane Smith',
      date: 'July 7, 2024',
      imageUrl: 'https://picsum.photos/id/1018/800/450',
      videoUrl: '#',
    },
    {
      title: 'The Power of Prayer',
      series: 'Standalone',
      speaker: 'John Doe',
      date: 'June 30, 2024',
      imageUrl: 'https://picsum.photos/id/1019/800/450',
      videoUrl: '#',
    },
     {
      title: 'God\'s Grace in a Broken World',
      series: 'Amazing Grace',
      speaker: 'Peter Jones',
      date: 'June 23, 2024',
      imageUrl: 'https://picsum.photos/id/1021/800/450',
      videoUrl: '#',
    },
    {
      title: 'Finding Joy in the Journey',
      series: 'Amazing Grace',
      speaker: 'John Doe',
      date: 'June 16, 2024',
      imageUrl: 'https://picsum.photos/id/1022/800/450',
      videoUrl: '#',
    },
  ];

  latestSermon = this.sermons[0];
  previousSermons = this.sermons.slice(1);
}
