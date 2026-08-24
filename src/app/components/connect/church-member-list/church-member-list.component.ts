import { Component, ChangeDetectorRef, OnInit, ViewChild, ElementRef } from '@angular/core';
import {
  Firestore,
  collectionData,
  collection,
  doc,
  deleteDoc,
  setDoc,
  serverTimestamp
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-church-member-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './church-member-list.component.html',
  styleUrls: ['./church-member-list.component.scss']
})
export class ChurchMemberListComponent implements OnInit {
  members$: Observable<any[]> | undefined;

  selectedMember: any = null;       // Currently selected member
  photoPreview: string | null = null; // Base64 preview

  @ViewChild('photoInput') photoInput!: ElementRef<HTMLInputElement>;


  ministryOptions = [
    'Worship', 'Preaching','Kids', 'Media', 'Outreach','Hospitality',
    'Youth','Young Adults','Prayer Team','Discipleship','Evangelism',
    'Small Groups','Follow‑Up / New Believers','Ushering / Welcome Team',
    'Tech / Sound','Livestream / Production','Social Media','Graphic Design',
    'Events & Logistics','Men’s Ministry','Women’s Ministry','Marriage Ministry',
    'Counseling / Care','Community Service','Music / Band','Missions',
    'Dance / Creative Arts','Facilities / Setup Team'
  ];

  availabilityOptions = ['Weekdays', 'Weekends', 'Mornings', 'Evenings'];

  constructor(private firestore: Firestore, private cdr: ChangeDetectorRef, private translate: TranslateService) {}

  ngOnInit() {
    const membersCollection = collection(this.firestore, 'churchMembers');
    this.members$ = collectionData(membersCollection, { idField: 'id' }) as Observable<any[]>;
  }

  /** Delete a member */
  async deleteMember(member: any) {
    if (!confirm(this.translate.instant('MEMBERLIST.CONFIRM_DELETE', { name: member.name }))) return;

    try {
      const docRef = doc(this.firestore, `churchMembers/${member.id}`);
      await deleteDoc(docRef);
      alert(this.translate.instant('MEMBERLIST.DELETED_SUCCESS'));
    } catch (error) {
      console.error('Error deleting member:', error);
      alert(this.translate.instant('MEMBERLIST.DELETE_ERROR'));
    }
  }

  /** Select member for editing */
  selectMember(member: any) {
    this.selectedMember = { ...member }; // clone object to prevent direct changes
    this.photoPreview = member.photoBase64 || null;
  }

  /** Cancel update and reset */
  cancelUpdate(form: NgForm) {
    this.selectedMember = null;
    this.photoPreview = null;
    form.resetForm();
  }

  /** Triggered when a new photo is selected */
  onPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    // Optional: limit size
    if (file.size > 500 * 1024) {
      alert(this.translate.instant('MEMBERLIST.PHOTO_TOO_LARGE'));
      input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.photoPreview = reader.result as string;
      if (this.selectedMember) {
        this.selectedMember.photoBase64 = reader.result as string;
      }
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  }

  /** Remove current photo */
  removePhoto() {
    if (!this.selectedMember) return;

    this.photoPreview = null;
    this.selectedMember.photoBase64 = null;

    // Reset file input so a new file can be selected
    if (this.photoInput && this.photoInput.nativeElement) {
      this.photoInput.nativeElement.value = '';
    }

    this.cdr.detectChanges();
  }

  /** Handle array checkboxes for ministry / availability */
  toggleArrayValue(array: string[], value: string) {
    const index = array.indexOf(value);
    if (index === -1) {
      array.push(value);
    } else {
      array.splice(index, 1);
    }
    this.cdr.detectChanges();
  }

  /** Handle comma-separated languages input */
  onLanguagesChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (this.selectedMember) {
      this.selectedMember.languages = input.value
        .split(',')
        .map(lang => lang.trim())
        .filter(lang => lang.length > 0);
    }
  }

  /** Update member in Firestore */
  async updateMember(form: NgForm) {
    if (!this.selectedMember) return;

    try {
      const docRef = doc(this.firestore, `churchMembers/${this.selectedMember.id}`);
      await setDoc(docRef, {
        ...this.selectedMember,
        updatedAt: serverTimestamp()
      });
      alert(this.translate.instant('MEMBERLIST.UPDATED_SUCCESS'));
      this.selectedMember = null;
      this.photoPreview = null;
      form.resetForm();
    } catch (error) {
      console.error('Error updating member:', error);
      alert(this.translate.instant('MEMBERLIST.UPDATE_ERROR'));
    }
  }

  /** Open file dialog programmatically */

}
