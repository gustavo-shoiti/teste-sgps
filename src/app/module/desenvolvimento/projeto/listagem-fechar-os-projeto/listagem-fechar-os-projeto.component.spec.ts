import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListagemFecharOsProjetoComponent } from './listagem-fechar-os-projeto.component';

describe('ListagemFecharOsProjetoComponent', () => {
  let component: ListagemFecharOsProjetoComponent;
  let fixture: ComponentFixture<ListagemFecharOsProjetoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListagemFecharOsProjetoComponent]
    });
    fixture = TestBed.createComponent(ListagemFecharOsProjetoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
