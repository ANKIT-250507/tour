import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Shimla } from './shimla';

describe('Shimla', () => {
  let component: Shimla;
  let fixture: ComponentFixture<Shimla>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shimla]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Shimla);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
