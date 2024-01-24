import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioParticipacaoResultadosEquipeComponent } from './relatorio-participacao-resultados-equipe.component';

describe('RelatorioParticipacaoResultadosEquipeComponent', () => {
  let component: RelatorioParticipacaoResultadosEquipeComponent;
  let fixture: ComponentFixture<RelatorioParticipacaoResultadosEquipeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioParticipacaoResultadosEquipeComponent]
    });
    fixture = TestBed.createComponent(RelatorioParticipacaoResultadosEquipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
