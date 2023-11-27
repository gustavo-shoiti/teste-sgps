import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

@Component({
  selector: 'app-modal-dias',
  templateUrl: './modal-dias.component.html',
  styleUrls: ['./modal-dias.component.scss']
})
export class ModalDiasComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  formulario!: FormGroup;

  titulo = "Dias de Semana";

  _arrayDiasSelecionados = new Array();
  _arrayTodosDias: any = ([{ data: "0", label: "DOM" }, { data: "1", label: "SEG" }, { data: "2", label: "TER" }, { data: "3", label: "QUA" }, { data: "4", label: "QUI" }, { data: "5", label: "SEX" }, { data: "6", label: "SAB" }]);

  callback!: Function;

  constructor() {
    this.carregaFormulario();
  }

  carregaCheck() {
    let _arrayDiasSelecionadosTemp = this._arrayDiasSelecionados;

    if (_arrayDiasSelecionadosTemp != null) {
      this.carregaFormulario()
      for (let i = 0; i < _arrayDiasSelecionadosTemp.length; i++) {

        switch (_arrayDiasSelecionadosTemp[i].label) {
          case "DOM":
            this.formulario.controls['domingo'].setValue(true);
            break;
          case "SEG":
            this.formulario.controls['segunda'].setValue(true);
            break;
          case "TER":
            this.formulario.controls['terca'].setValue(true);
            break;
          case "QUA":
            this.formulario.controls['quarta'].setValue(true);
            break;
          case "QUI":
            this.formulario.controls['quinta'].setValue(true);
            break;
          case "SEX":
            this.formulario.controls['sexta'].setValue(true);
            break;
          case "SAB":
            this.formulario.controls['sabado'].setValue(true);
            break;
        }
      }
    }
    _arrayDiasSelecionadosTemp = new Array<any>();
  }

  obterDiasDaSemana() {
    return this._arrayTodosDias;
  }

  recuperaDiasSemana() {
    return this._arrayDiasSelecionados;
  }

  destroiDiasSemana() {
    let _arrayDiasSelecionados: Array<any>;
  }

  carregarDiasSemana() {
    let form = this.formulario.value;

    this._arrayDiasSelecionados = new Array<any>();

    if (form.domingo == true) {
      this._arrayDiasSelecionados.push(this._arrayTodosDias[0]);
    }

    if (form.segunda == true) {

      this._arrayDiasSelecionados.push(this._arrayTodosDias[1]);
    }

    if (form.terca == true) {

      this._arrayDiasSelecionados.push(this._arrayTodosDias[2]);
    }

    if (form.quarta == true) {

      this._arrayDiasSelecionados.push(this._arrayTodosDias[3]);
    }

    if (form.quinta == true) {

      this._arrayDiasSelecionados.push(this._arrayTodosDias[4]);
    }

    if (form.sexta == true) {

      this._arrayDiasSelecionados.push(this._arrayTodosDias[5]);
    }

    if (form.sabado == true) {

      this._arrayDiasSelecionados.push(this._arrayTodosDias[6]);
    }

    this.callback(this._arrayDiasSelecionados);

    this.modal.hide();
  }

  abrirModal(callback: Function) {
    this.titulo = "Dias de Semana";
    this._arrayDiasSelecionados = new Array();
    this.carregaCheck();
    this.modal.show();
    this.callback = callback;
  }

  carregaFormulario() {
    this.formulario = new FormGroup({
      domingo: new FormControl(false, Validators.required),
      segunda: new FormControl(false, Validators.required),
      terca: new FormControl(false, Validators.required),
      quarta: new FormControl(false, Validators.required),
      quinta: new FormControl(false, Validators.required),
      sexta: new FormControl(false, Validators.required),
      sabado: new FormControl(false, Validators.required),
    });
  }

  hide() {
    this.modal.hide();
  }

  fechar() {
    this.modal.hide();
    this.callback(null);
  }

}

