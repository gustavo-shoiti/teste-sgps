import { Component, OnInit, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { AgendamentoGeralDesenvolvimentoService } from 'src/app/service/web/agendamento-geral-desenvolvimento.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { FunctionsUtil } from 'src/app/util/functions-util';

@Component({
  selector: 'app-modal-listagem-apontamento',
  templateUrl: './modal-listagem-apontamento.component.html',
  styleUrls: ['./modal-listagem-apontamento.component.scss']
})
export class ModalListagemApontamentoComponent implements OnInit {

  @ViewChild('modalListagemApontamento') modalListagemApontamento!: ModalBasicComponent;

  tempoTotalFormatado: string = "";
  _apontamentoGeralDesenvolvimento: any[] = [];
  _apontamento: any[] = [];
  isChecked: boolean = false;
  carregando: boolean = false;


  constructor(private _agendamentoGeralDesenvolvimentoService: AgendamentoGeralDesenvolvimentoService) { }

  ngOnInit() {}

  open(codOrd: any) {
    this.listar(codOrd);
    this.modalListagemApontamento.show();
  }

  closed(){
    this.tempoTotalFormatado = "";
    this._apontamentoGeralDesenvolvimento = [];
    this._apontamento = [];
    this.isChecked = false;
    this.carregando = false;
    this.modalListagemApontamento.hide();
  }

  async verificaCheckProdutividade(event: any) {
    this.isChecked = event;

    if (this.isChecked) {
      this._apontamento = [];

      for (let i = 0; i < this._apontamentoGeralDesenvolvimento.length; i++) {
        if (this._apontamentoGeralDesenvolvimento[i].consideraProdutividade == 'S') {
          this._apontamento.push(this._apontamentoGeralDesenvolvimento[i]);
        }
      }
    } else {
      this._apontamento = [];
      this._apontamento = this._apontamentoGeralDesenvolvimento;
    }
    this.somarTempoTotal();

  }

  async listar(codOrd: string) {
    this.carregando = true;
    let filtros = new Array<Filtro>();
    let filtroApontamento: Filtro;
    try {
      filtroApontamento = new Filtro(FiltroConst.APONTAMENTO_TICKET, codOrd);
      filtros.push(filtroApontamento);

      let res = await this._agendamentoGeralDesenvolvimentoService.listar(filtros);
      this._apontamentoGeralDesenvolvimento = Object.assign(new Array(), res.data.body);
      this._apontamento = this._apontamentoGeralDesenvolvimento;

      this.somarTempoTotal();

    } catch (e) {
      console.error(e);
    }
  }

  async somarTempoTotal() {
    let somaTempo = 0;
    for (let i = 0; i < this._apontamento.length; i++) {
      let recebeTempo: AgendamentoGeral;

      recebeTempo = this._apontamento[i] as AgendamentoGeral;

      if (FunctionsUtil.horaNumberToString(recebeTempo.tempo).split(":")[0] != "71") {
        somaTempo += Number(recebeTempo.tempo);
      }
    }
    this.tempoTotalFormatado = FunctionsUtil.horaNumberToString(somaTempo);
    this.carregando = false;
  }
}


