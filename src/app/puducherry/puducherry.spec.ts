import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Puducherry } from './puducherry';

describe('Puducherry', () => {
  let component: Puducherry;
  let fixture: ComponentFixture<Puducherry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Puducherry]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Puducherry);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
