import {Component, OnInit, ChangeDetectorRef, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { UpcomingEventCardComponent } from '../upcoming-event-card/upcoming-event-card.component';
import { collection, collectionData, Firestore } from '@angular/fire/firestore';
import { EventsModel } from '../../../models/Events.model';
import {AuthService} from '../../../services/auth.service';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-upcoming-events',
  imports: [CommonModule, UpcomingEventCardComponent, TranslateModule],
  templateUrl: './upcoming-events.component.html',
  standalone: true,
  styleUrls: ['./upcoming-events.component.scss']
})
export class UpcomingEventsComponent implements OnInit {
  events: EventsModel[] = [];

  paginatedEvents: EventsModel[] = [];

  currentPage = 1;
  pageSize = 3; // change as needed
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
      this.updatePagination();

      this.cdr.detectChanges();
    });
  }

  updatePagination() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedEvents = this.events.slice(startIndex, endIndex);
  }

  nextPage() {
    if (this.currentPage * this.pageSize < this.events.length) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  totalPages(): number {
    return Math.ceil(this.events.length / this.pageSize);
  }

  handleDelete(eventId: string) {
    this.events = this.events.filter(e => e.id !== eventId);

    // Fix page overflow issue
    if ((this.currentPage - 1) * this.pageSize >= this.events.length) {
      this.currentPage--;
    }

    this.updatePagination();
  }
}
