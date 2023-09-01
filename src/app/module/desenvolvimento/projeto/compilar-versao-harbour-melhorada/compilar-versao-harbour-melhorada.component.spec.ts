import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CompilarVersaoHarbourMelhoradaComponent } from './compilar-versao-harbour-melhorada.component';

describe('CompilarVersaoHarbourMelhoradaComponent', () => {
  let component: CompilarVersaoHarbourMelhoradaComponent;
  let fixture: ComponentFixture<CompilarVersaoHarbourMelhoradaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CompilarVersaoHarbourMelhoradaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CompilarVersaoHarbourMelhoradaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
