import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarriagePreparationCourseComponent } from './marriage-preparation-course.component';

describe('MarriagePreparationCourseComponent', () => {
  let component: MarriagePreparationCourseComponent;
  let fixture: ComponentFixture<MarriagePreparationCourseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarriagePreparationCourseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarriagePreparationCourseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
