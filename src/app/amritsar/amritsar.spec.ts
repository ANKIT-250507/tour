import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Amritsar } from './amritsar';

describe('Amritsar', () => {
  let component: Amritsar;
  let fixture: ComponentFixture<Amritsar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Amritsar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Amritsar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
