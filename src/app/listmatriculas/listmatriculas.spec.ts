import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listmatriculas } from './listmatriculas';

describe('Listmatriculas', () => {
  let component: Listmatriculas;
  let fixture: ComponentFixture<Listmatriculas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listmatriculas],
    }).compileComponents();

    fixture = TestBed.createComponent(Listmatriculas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
