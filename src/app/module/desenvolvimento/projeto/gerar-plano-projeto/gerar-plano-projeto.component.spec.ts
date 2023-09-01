import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GerarPlanoProjetoComponent } from './gerar-plano-projeto.component';

describe('GerarPlanoProjetoComponent', () => {
  let component: GerarPlanoProjetoComponent;
  let fixture: ComponentFixture<GerarPlanoProjetoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GerarPlanoProjetoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GerarPlanoProjetoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
