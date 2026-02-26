import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterBaptismClassComponent } from './water-baptism-class.component';

describe('WaterBaptismClassComponent', () => {
  let component: WaterBaptismClassComponent;
  let fixture: ComponentFixture<WaterBaptismClassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterBaptismClassComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaterBaptismClassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
