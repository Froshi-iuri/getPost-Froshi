import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listcursos } from './listcursos';

describe('Listcursos', () => {
  let component: Listcursos;
  let fixture: ComponentFixture<Listcursos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listcursos],
    }).compileComponents();

    fixture = TestBed.createComponent(Listcursos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
