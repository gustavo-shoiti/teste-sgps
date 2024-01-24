import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioResumoGeralComponent } from './relatorio-resumo-geral.component';

describe('RelatorioResumoGeralComponent', () => {
  let component: RelatorioResumoGeralComponent;
  let fixture: ComponentFixture<RelatorioResumoGeralComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioResumoGeralComponent]
    });
    fixture = TestBed.createComponent(RelatorioResumoGeralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
