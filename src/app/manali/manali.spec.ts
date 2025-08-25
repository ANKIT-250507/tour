import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Manali } from './manali';

describe('Manali', () => {
  let component: Manali;
  let fixture: ComponentFixture<Manali>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Manali]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Manali);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
