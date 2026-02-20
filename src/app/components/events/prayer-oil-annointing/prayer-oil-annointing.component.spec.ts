import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrayerOilAnnointingComponent } from './prayer-oil-annointing.component';

describe('PrayerOilAnnointingComponent', () => {
  let component: PrayerOilAnnointingComponent;
  let fixture: ComponentFixture<PrayerOilAnnointingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrayerOilAnnointingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrayerOilAnnointingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
