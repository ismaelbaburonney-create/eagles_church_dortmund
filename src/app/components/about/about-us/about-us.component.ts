import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
interface Belief {
  title: string;
  content: string;
}

interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
}
@Component({
  selector: 'app-about-us',
  imports: [TranslateModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class AboutUsComponent {

  safeVideoUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    const videoUrl = "https://www.youtube.com/embed/yc38f1LcdZg";

    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(videoUrl);
  }

  openBeliefIndex = signal<number | null>(null);

  beliefs: Belief[] = [
    {
      title: 'ABOUTUS.BELIEF_BIBLE_TITLE',
      content: 'ABOUTUS.BELIEF_BIBLE_CONTENT'
    },
    {
      title: 'ABOUTUS.BELIEF_GOD_TITLE',
      content: 'ABOUTUS.BELIEF_GOD_CONTENT'
    },
    {
      title: 'ABOUTUS.BELIEF_JESUS_TITLE',
      content: 'ABOUTUS.BELIEF_JESUS_CONTENT'
    },
    {
      title: 'ABOUTUS.BELIEF_HOLY_SPIRIT_TITLE',
      content: 'ABOUTUS.BELIEF_HOLY_SPIRIT_CONTENT'
    },
    {
      title: 'ABOUTUS.BELIEF_HUMAN_BEINGS_TITLE',
      content: 'ABOUTUS.BELIEF_HUMAN_BEINGS_CONTENT'
    },
    {
      title: 'ABOUTUS.BELIEF_SALVATION_TITLE',
      content: 'ABOUTUS.BELIEF_SALVATION_CONTENT'
    },
    {
      title: 'ABOUTUS.BELIEF_ETERNAL_SECURITY_TITLE',
      content: 'ABOUTUS.BELIEF_ETERNAL_SECURITY_CONTENT'
    },
    {
      title: 'ABOUTUS.BELIEF_ETERNITY_TITLE',
      content: 'ABOUTUS.BELIEF_ETERNITY_CONTENT'
    }
  ];

  team: TeamMember[] = [
    { name: 'Pastor Gerald Yankey', role: 'STAFF.ROLE_SENIOR_PASTOR', imageUrl: '/pastor_gerald.png' },
    { name: 'Pastor Jolly', role: 'STAFF.ROLE_SENIOR_PASTOR', imageUrl: '/pastor_jolly.png' },
    { name: 'Pastor Jolly', role: 'STAFF.ROLE_SENIOR_PASTOR', imageUrl: '/pastor_jolly.png' },
    { name: 'Mary Williams', role: 'STAFF.ROLE_CHILDRENS_DIRECTOR', imageUrl: 'https://picsum.photos/id/1012/400/400' },
    { name: 'David Brown', role: 'STAFF.ROLE_EXECUTIVE_PASTOR', imageUrl: 'https://picsum.photos/id/1013/400/400' },
    { name: 'Susan Davis', role: 'STAFF.ROLE_CONNECTIONS_DIRECTOR', imageUrl: 'https://picsum.photos/id/1014/400/400' },
    { name: 'Michael Miller', role: 'STAFF.ROLE_MISSIONS_COORDINATOR', imageUrl: 'https://picsum.photos/id/1015/400/400' },
    { name: 'Sarah Wilson', role: 'STAFF.ROLE_OFFICE_ADMINISTRATOR', imageUrl: 'https://picsum.photos/id/1025/400/400' },
  ];

  toggleBelief(index: number): void {
    if (this.openBeliefIndex() === index) {
      this.openBeliefIndex.set(null);
    } else {
      this.openBeliefIndex.set(index);
    }
  }

}
