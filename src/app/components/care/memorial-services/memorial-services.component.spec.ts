import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemorialServicesComponent } from './memorial-services.component';

describe('MemorialServicesComponent', () => {
  let component: MemorialServicesComponent;
  let fixture: ComponentFixture<MemorialServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemorialServicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MemorialServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
