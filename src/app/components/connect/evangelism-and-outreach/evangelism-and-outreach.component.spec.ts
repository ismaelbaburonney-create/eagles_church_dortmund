import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvangelismAndOutreachComponent } from './evangelism-and-outreach.component';

describe('EvangelismAndOutreachComponent', () => {
  let component: EvangelismAndOutreachComponent;
  let fixture: ComponentFixture<EvangelismAndOutreachComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvangelismAndOutreachComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvangelismAndOutreachComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
