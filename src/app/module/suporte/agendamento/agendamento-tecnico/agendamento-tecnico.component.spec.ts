import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgendamentoTecnicoComponent } from './agendamento-tecnico.component';

describe('AgendamentoTecnicoComponent', () => {
  let component: AgendamentoTecnicoComponent;
  let fixture: ComponentFixture<AgendamentoTecnicoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AgendamentoTecnicoComponent]
    });
    fixture = TestBed.createComponent(AgendamentoTecnicoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
