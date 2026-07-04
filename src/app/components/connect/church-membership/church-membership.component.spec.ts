import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChurchMembershipComponent } from './church-membership.component';

describe('ChurchMembershipComponent', () => {
  let component: ChurchMembershipComponent;
  let fixture: ComponentFixture<ChurchMembershipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChurchMembershipComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChurchMembershipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
