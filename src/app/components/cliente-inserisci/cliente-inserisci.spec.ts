import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteInserisci } from './cliente-inserisci';

describe('ClienteInserisci', () => {
  let component: ClienteInserisci;
  let fixture: ComponentFixture<ClienteInserisci>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteInserisci]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClienteInserisci);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
