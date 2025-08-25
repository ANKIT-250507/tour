import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jaipur } from './jaipur';

describe('Jaipur', () => {
  let component: Jaipur;
  let fixture: ComponentFixture<Jaipur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jaipur]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Jaipur);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
