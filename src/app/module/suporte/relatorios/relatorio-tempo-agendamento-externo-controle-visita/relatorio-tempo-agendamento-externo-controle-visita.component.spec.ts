import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioTempoAgendamentoExternoControleVisitaComponent } from './relatorio-tempo-agendamento-externo-controle-visita.component';

describe('RelatorioTempoAgendamentoExternoControleVisitaComponent', () => {
  let component: RelatorioTempoAgendamentoExternoControleVisitaComponent;
  let fixture: ComponentFixture<RelatorioTempoAgendamentoExternoControleVisitaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioTempoAgendamentoExternoControleVisitaComponent]
    });
    fixture = TestBed.createComponent(RelatorioTempoAgendamentoExternoControleVisitaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
