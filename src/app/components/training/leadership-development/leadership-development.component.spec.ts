import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadershipDevelopmentComponent } from './leadership-development.component';

describe('LeadershipDevelopmentComponent', () => {
  let component: LeadershipDevelopmentComponent;
  let fixture: ComponentFixture<LeadershipDevelopmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadershipDevelopmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeadershipDevelopmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
