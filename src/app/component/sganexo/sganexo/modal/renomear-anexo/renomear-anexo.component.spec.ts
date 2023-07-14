import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RenomearAnexoComponent } from './renomear-anexo.component';

describe('RenomearAnexoComponent', () => {
  let component: RenomearAnexoComponent;
  let fixture: ComponentFixture<RenomearAnexoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RenomearAnexoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RenomearAnexoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
