import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mussoorie } from './mussoorie';

describe('Mussoorie', () => {
  let component: Mussoorie;
  let fixture: ComponentFixture<Mussoorie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mussoorie]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mussoorie);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
