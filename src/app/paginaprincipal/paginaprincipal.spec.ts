import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paginaprincipal } from './paginaprincipal';

describe('Paginaprincipal', () => {
  let component: Paginaprincipal;
  let fixture: ComponentFixture<Paginaprincipal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paginaprincipal],
    }).compileComponents();

    fixture = TestBed.createComponent(Paginaprincipal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
