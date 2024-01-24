import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioParticipacaoIndicadorEntregaSlaComponent } from './relatorio-participacao-indicador-entrega-sla.component';

describe('RelatorioParticipacaoIndicadorEntregaSlaComponent', () => {
  let component: RelatorioParticipacaoIndicadorEntregaSlaComponent;
  let fixture: ComponentFixture<RelatorioParticipacaoIndicadorEntregaSlaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioParticipacaoIndicadorEntregaSlaComponent]
    });
    fixture = TestBed.createComponent(RelatorioParticipacaoIndicadorEntregaSlaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
