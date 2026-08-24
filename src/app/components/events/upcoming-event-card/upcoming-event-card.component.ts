import {ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import {deleteDoc, doc, Firestore, updateDoc} from '@angular/fire/firestore';
import {Router} from '@angular/router';
import {EventsModel} from '../../../models/Events.model';
import {AuthService} from '../../../services/auth.service';
import {TranslateModule} from '@ngx-translate/core';


@Component({
  selector: 'app-upcoming-event-card',
  imports: [CommonModule, TranslateModule],
  templateUrl: './upcoming-event-card.component.html',
  styleUrl: './upcoming-event-card.component.scss'
})
export class UpcomingEventCardComponent implements OnInit{
  @Input() event!: EventsModel;   // 👈 single event input
  isLoggedIn = signal(false);

  @Output() delete = new EventEmitter<string>();
  @Output() update = new EventEmitter<EventsModel>();

  @Input() isAdmin = false;


  constructor(private fireStore: Firestore,
              private cdr: ChangeDetectorRef,
              private router:Router,
              private authService:AuthService) {

  }

  ngOnInit(): void {
    console.log("event video ", this.event.facebook_video)

    this.authService.isLoggedIn().subscribe(status => {
      this.isLoggedIn.set(status);
    });
  }


  onUpdate() {
    console.log("update",this.event.id)
    this.router.navigate(['/events/update-upcoming-events', this.event.id]);

  }

  openFlyer(flyer: any) {
    const newTab = window.open();
    if (newTab) {
      newTab.document.write(`<img src="${flyer}" style="width:100%">`);
    }
  }

  async onDelete() {
    const confirmDelete = window.confirm("Are you sure you want to delete this event?");
    if (!confirmDelete) {
      return;
    }
    try {
      const eventDocRef = doc(this.fireStore, `events/${this.event.id}`);
      await deleteDoc(eventDocRef);
      alert("Event deleted successfully");
      console.log(`Event ${this.event.id} deleted`);
      this.delete.emit(this.event.id); // emit event if parent needs to know
    } catch (error) {
      console.error("Error deleting event:", error);
      alert("Failed to delete the event. Please try again.");
    }
  }

  isEventPassed(): boolean {
    if (!this.event?.date) return false;
    const eventDate = new Date(this.event.date);
    const today = new Date();
    return eventDate < today;
  }



  watchSermon() {
    if (!this.event?.facebook_video) {
      return;
    }

    const url = this.event.facebook_video.trim();

    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');

    if (!newWindow) {
      alert('Please allow popups for this website.');
    }
  }


}
