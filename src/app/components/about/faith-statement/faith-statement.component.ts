import {Component, signal} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
interface Belief {
  title: string;
  content: string;
}

@Component({
  selector: 'app-faith-statement',
  imports: [TranslateModule],
  templateUrl: './faith-statement.component.html',
  styleUrl: './faith-statement.component.scss'
})
export class FaithStatementComponent {
  openBeliefIndex = signal<number | null>(null);


  beliefs: Belief[] = [
    {
      title: 'FAITH.BELIEF_BIBLE_TITLE',
      content: 'FAITH.BELIEF_BIBLE_CONTENT'
    },
    {
      title: 'FAITH.BELIEF_GOD_TITLE',
      content: 'FAITH.BELIEF_GOD_CONTENT'
    },
    {
      title: 'FAITH.BELIEF_JESUS_TITLE',
      content: 'FAITH.BELIEF_JESUS_CONTENT'
    },
    {
      title: 'FAITH.BELIEF_HOLY_SPIRIT_TITLE',
      content: 'FAITH.BELIEF_HOLY_SPIRIT_CONTENT'
    },
    {
      title: 'FAITH.BELIEF_HUMAN_BEINGS_TITLE',
      content: 'FAITH.BELIEF_HUMAN_BEINGS_CONTENT'
    },
    {
      title: 'FAITH.BELIEF_SALVATION_TITLE',
      content: 'FAITH.BELIEF_SALVATION_CONTENT'
    },
    {
      title: 'FAITH.BELIEF_ETERNAL_SECURITY_TITLE',
      content: 'FAITH.BELIEF_ETERNAL_SECURITY_CONTENT'
    },
    {
      title: 'FAITH.BELIEF_ETERNITY_TITLE',
      content: 'FAITH.BELIEF_ETERNITY_CONTENT'
    }
  ];

  toggleBelief(index: number): void {
    if (this.openBeliefIndex() === index) {
      this.openBeliefIndex.set(null);
    } else {
      this.openBeliefIndex.set(index);
    }
  }
}
