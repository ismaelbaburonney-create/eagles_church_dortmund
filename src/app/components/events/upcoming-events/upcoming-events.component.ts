import {Component, OnInit, ChangeDetectorRef, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { UpcomingEventCardComponent } from '../upcoming-event-card/upcoming-event-card.component';
import { collection, collectionData, Firestore } from '@angular/fire/firestore';
import { EventsModel } from '../../../models/Events.model';
import {AuthService} from '../../../services/auth.service';

@Component({
  selector: 'app-upcoming-events',
  imports: [CommonModule, UpcomingEventCardComponent],
  templateUrl: './upcoming-events.component.html',
  standalone: true,
  styleUrls: ['./upcoming-events.component.scss']
})
export class UpcomingEventsComponent implements OnInit {
  events: EventsModel[] = [];
  isLoggedIn = signal(false);

  constructor(private fireStore: Firestore, private cdr: ChangeDetectorRef, private authService:AuthService) {}

  ngOnInit(): void {



    const eventsCollection = collection(this.fireStore, 'events');

    collectionData(eventsCollection, { idField: 'id' }).subscribe((data: any) => {
      // Sort events descending by date
      this.events = data.sort((a: EventsModel, b: EventsModel) => {
        const dateA = a.date ? new Date(a.date).getTime() : -Infinity;
        const dateB = b.date ? new Date(b.date).getTime() : -Infinity;
        return dateB - dateA;
      });

      // Manually trigger change detection if needed
      this.cdr.detectChanges();
    });
  }
}
