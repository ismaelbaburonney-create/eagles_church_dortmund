import { Component, ChangeDetectorRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import {FormsModule, NgForm} from '@angular/forms';
import {
  Firestore,
  collection,
  doc,
  runTransaction,
  increment,
  setDoc
} from '@angular/fire/firestore';
import {CommonModule} from '@angular/common';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-add-new-events',
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './add-new-events.component.html',
  styleUrl: './add-new-events.component.scss'
})
export class AddNewEventsComponent {
  @ViewChild('addEvent') eventForm!: NgForm;
  @Input() isAdmin = false;

  @Output() eventAdded = new EventEmitter<any>();

  previewUrl: string | ArrayBuffer | null = null;
  flyerBase64: string = '';
  newId: number = 0;

  events = {
    id: '',
    title: '',
    description: '',
    flyer: '',
    date: '',
    time: '',
    location: '',
    contact_person: '',
    facebook_video:''
  };

  constructor(
    private firestore: Firestore,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {}

  /** Handle flyer upload + Base64 conversion */
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (!file) return;

    if (file.size > 500 * 1024) {
      alert('Please upload an image smaller than 500 KB.');
      this.previewUrl = null;
      this.flyerBase64 = '';
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result;
      this.flyerBase64 = reader.result as string;
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  /** Submit event to Firestore */
  async onSubmit() {
    try {
      // Auto-increment ID
      const counterRef = doc(this.firestore, 'counters/eventsCounter');

      await runTransaction(this.firestore, async (transaction) => {
        const counterSnap = await transaction.get(counterRef);

        if (!counterSnap.exists()) {
          transaction.set(counterRef, { value: 1 });
          this.newId = 1;
        } else {
          const currentValue = counterSnap.data()['value'] || 0;
          this.newId = currentValue + 1;
          transaction.update(counterRef, { value: increment(1) });
        }
      });

      // Save event
      const eventsCollection = collection(this.firestore, 'events');
      const docRef = doc(eventsCollection, this.newId.toString());

      await setDoc(docRef, {
        id: this.newId,
        title: this.events.title,
        description: this.events.description,
        flyer: this.flyerBase64,
        date: this.events.date,
        time: this.events.time,
        location: this.events.location,
        facebook_video: this.events.facebook_video,
        contact_person: this.events.contact_person
      });

      alert('Event Created Successfully!');
      // this.eventAdded.emit({ id: this.newId, ...this.events });

      this.resetForm();

    } catch (error) {
      console.error('Error adding event:', error);
      alert('Failed to add event.');
    }
  }

  /** Reset form */
  resetForm() {
    this.eventForm.resetForm();
    this.previewUrl = null;
    this.flyerBase64 = '';

    this.events = {
      id: '',
      title: '',
      description: '',
      flyer: '',
      date: '',
      time: '',
      location: '',
      contact_person: '',
      facebook_video:''
    };

    this.cdr.detectChanges();
  }

}
