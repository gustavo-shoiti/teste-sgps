import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioClientesUfMunicipiosComponent } from './relatorio-clientes-uf-municipios.component';

describe('RelatorioClientesUfMunicipiosComponent', () => {
  let component: RelatorioClientesUfMunicipiosComponent;
  let fixture: ComponentFixture<RelatorioClientesUfMunicipiosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioClientesUfMunicipiosComponent]
    });
    fixture = TestBed.createComponent(RelatorioClientesUfMunicipiosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
