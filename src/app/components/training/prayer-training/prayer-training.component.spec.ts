import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrayerTrainingComponent } from './prayer-training.component';

describe('PrayerTrainingComponent', () => {
  let component: PrayerTrainingComponent;
  let fixture: ComponentFixture<PrayerTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrayerTrainingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrayerTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
