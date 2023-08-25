import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TelaSLAComponent } from './tela-sla.component';

describe('TelaSLAComponent', () => {
  let component: TelaSLAComponent;
  let fixture: ComponentFixture<TelaSLAComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TelaSLAComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TelaSLAComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
