import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalVisitationComponent } from './hospital-visitation.component';

describe('HospitalVisitationComponent', () => {
  let component: HospitalVisitationComponent;
  let fixture: ComponentFixture<HospitalVisitationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalVisitationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalVisitationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
