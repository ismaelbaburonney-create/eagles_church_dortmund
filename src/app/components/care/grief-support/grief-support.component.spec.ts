import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GriefSupportComponent } from './grief-support.component';

describe('GriefSupportComponent', () => {
  let component: GriefSupportComponent;
  let fixture: ComponentFixture<GriefSupportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GriefSupportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GriefSupportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
