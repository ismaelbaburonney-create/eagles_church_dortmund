import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MusicClassComponent } from './music-class.component';

describe('MusicClassComponent', () => {
  let component: MusicClassComponent;
  let fixture: ComponentFixture<MusicClassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MusicClassComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MusicClassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
