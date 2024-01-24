import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent } from './relatorio-clientes-tecnico-responsavel-atendimento-suporte.component';

describe('RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent', () => {
  let component: RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent;
  let fixture: ComponentFixture<RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent]
    });
    fixture = TestBed.createComponent(RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
