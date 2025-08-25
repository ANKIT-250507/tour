import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kerala } from './kerala';

describe('Kerala', () => {
  let component: Kerala;
  let fixture: ComponentFixture<Kerala>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kerala]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kerala);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
