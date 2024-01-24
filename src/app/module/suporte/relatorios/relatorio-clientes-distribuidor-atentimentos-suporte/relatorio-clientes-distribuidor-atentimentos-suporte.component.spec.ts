import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioClientesDistribuidorAtentimentosSuporteComponent } from './relatorio-clientes-distribuidor-atentimentos-suporte.component';

describe('RelatorioClientesDistribuidorAtentimentosSuporteComponent', () => {
  let component: RelatorioClientesDistribuidorAtentimentosSuporteComponent;
  let fixture: ComponentFixture<RelatorioClientesDistribuidorAtentimentosSuporteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioClientesDistribuidorAtentimentosSuporteComponent]
    });
    fixture = TestBed.createComponent(RelatorioClientesDistribuidorAtentimentosSuporteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
