import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioPartirodutividadeTecnicoComponent } from './relatorio-partirodutividade-tecnico.component';

describe('RelatorioPartirodutividadeTecnicoComponent', () => {
  let component: RelatorioPartirodutividadeTecnicoComponent;
  let fixture: ComponentFixture<RelatorioPartirodutividadeTecnicoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioPartirodutividadeTecnicoComponent]
    });
    fixture = TestBed.createComponent(RelatorioPartirodutividadeTecnicoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
