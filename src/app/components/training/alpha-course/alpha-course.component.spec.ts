import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlphaCourseComponent } from './alpha-course.component';

describe('AlphaCourseComponent', () => {
  let component: AlphaCourseComponent;
  let fixture: ComponentFixture<AlphaCourseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlphaCourseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlphaCourseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
