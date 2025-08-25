import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jaisalmer } from './jaisalmer';

describe('Jaisalmer', () => {
  let component: Jaisalmer;
  let fixture: ComponentFixture<Jaisalmer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jaisalmer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Jaisalmer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
