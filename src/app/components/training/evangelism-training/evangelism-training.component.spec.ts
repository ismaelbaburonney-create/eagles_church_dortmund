import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvangelismTrainingComponent } from './evangelism-training.component';

describe('EvangelismTrainingComponent', () => {
  let component: EvangelismTrainingComponent;
  let fixture: ComponentFixture<EvangelismTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvangelismTrainingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvangelismTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
