import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listinstructores } from './listinstructores';

describe('Listinstructores', () => {
  let component: Listinstructores;
  let fixture: ComponentFixture<Listinstructores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listinstructores],
    }).compileComponents();

    fixture = TestBed.createComponent(Listinstructores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
