import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModificaCliente } from './modifica-cliente';

describe('ModificaCliente', () => {
  let component: ModificaCliente;
  let fixture: ComponentFixture<ModificaCliente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModificaCliente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModificaCliente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
