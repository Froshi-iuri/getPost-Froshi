import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listaprendices } from './listaprendices';

describe('Listaprendices', () => {
  let component: Listaprendices;
  let fixture: ComponentFixture<Listaprendices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listaprendices],
    }).compileComponents();

    fixture = TestBed.createComponent(Listaprendices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
