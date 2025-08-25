import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mumbai } from './mumbai';

describe('Mumbai', () => {
  let component: Mumbai;
  let fixture: ComponentFixture<Mumbai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mumbai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mumbai);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
