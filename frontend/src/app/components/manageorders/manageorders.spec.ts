import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Manageorders } from './manageorders';

describe('Manageorders', () => {
  let component: Manageorders;
  let fixture: ComponentFixture<Manageorders>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Manageorders]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Manageorders);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
