import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Delhi } from './delhi';

describe('Delhi', () => {
  let component: Delhi;
  let fixture: ComponentFixture<Delhi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Delhi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Delhi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
