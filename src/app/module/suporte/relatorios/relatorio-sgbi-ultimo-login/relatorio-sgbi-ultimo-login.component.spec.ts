import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatorioSgbiUltimoLoginComponent } from './relatorio-sgbi-ultimo-login.component';

describe('RelatorioSgbiUltimoLoginComponent', () => {
  let component: RelatorioSgbiUltimoLoginComponent;
  let fixture: ComponentFixture<RelatorioSgbiUltimoLoginComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RelatorioSgbiUltimoLoginComponent]
    });
    fixture = TestBed.createComponent(RelatorioSgbiUltimoLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
