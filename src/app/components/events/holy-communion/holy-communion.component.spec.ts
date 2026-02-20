import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HolyCommunionComponent } from './holy-communion.component';

describe('HolyCommunionComponent', () => {
  let component: HolyCommunionComponent;
  let fixture: ComponentFixture<HolyCommunionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HolyCommunionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HolyCommunionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
