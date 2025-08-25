import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sikkim } from './sikkim';

describe('Sikkim', () => {
  let component: Sikkim;
  let fixture: ComponentFixture<Sikkim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sikkim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sikkim);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
