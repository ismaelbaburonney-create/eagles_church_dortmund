import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {CommonModule} from '@angular/common';

interface ChurchEvent {
  title: string;
  date: string;
  location: string;
  description: string;
  imageUrl: string;
}

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class EventsComponent {
  events: ChurchEvent[] = [
    {
      title: 'Summer Family Movie Night',
      date: 'Friday, July 26, 2024',
      location: 'Church Lawn',
      description: 'Bring your blankets and chairs for a fun movie night under the stars! We\'ll have popcorn, snacks, and drinks.',
      imageUrl: 'https://picsum.photos/id/338/800/600',
    },
    {
      title: 'Youth Summer Camp',
      date: 'August 5-9, 2024',
      location: 'Mountain View Camp',
      description: 'An unforgettable week of fun, friends, and faith for all middle and high school students. Sign up today!',
      imageUrl: 'https://picsum.photos/id/433/800/600',
    },
    {
      title: 'Back to School Bash',
      date: 'Saturday, August 24, 2024',
      location: 'Church Parking Lot',
      description: 'Join us for a community-wide event with free backpacks, school supplies, games, food, and more!',
      imageUrl: 'https://picsum.photos/id/211/800/600',
    },
     {
      title: 'Women\'s Fall Conference',
      date: 'September 20-21, 2024',
      location: 'Main Sanctuary',
      description: 'A weekend of worship, teaching, and fellowship for women of all ages. Guest speaker to be announced soon.',
      imageUrl: 'https://picsum.photos/id/237/800/600',
    },
  ];
}
