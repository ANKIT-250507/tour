import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hyderabad } from './hyderabad';

describe('Hyderabad', () => {
  let component: Hyderabad;
  let fixture: ComponentFixture<Hyderabad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hyderabad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hyderabad);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
