import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Varanasi } from './varanasi';

describe('Varanasi', () => {
  let component: Varanasi;
  let fixture: ComponentFixture<Varanasi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Varanasi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Varanasi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
