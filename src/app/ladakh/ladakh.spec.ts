import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ladakh } from './ladakh';

describe('Ladakh', () => {
  let component: Ladakh;
  let fixture: ComponentFixture<Ladakh>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ladakh]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ladakh);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
