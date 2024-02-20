import { Component, OnInit, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { CompilacaoHarbourService } from 'src/app/service/web/compilacao-harbour.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { TableUtil } from 'src/app/util/table-util';

@Component({
  selector: 'app-compilacao-harbour-repositorio',
  templateUrl: './compilacao-harbour-repositorio.component.html',
  styleUrls: ['./compilacao-harbour-repositorio.component.scss']
})
export class CompilacaoHarbourRepositorioComponent implements OnInit {

  @ViewChild('modalCompilacaoHarbourRepositorio') modalCompilacaoHarbourRepositorio!: ModalBasicComponent;

  _gdCompilacao = new Array();

  public tableConfig = TableUtil.getConfig();

  marcarTodos = false;

  titulo: string = "";
  filtroCommand: string = "";

  callback!: Function;

  carregando = false;

  constructor(private _compilacaoHarbourService: CompilacaoHarbourService,
    private _alertService: AlertService) { }

  ngOnInit() {
  }

  onGetMessages(): any {
    return TableUtil.getMessagesDefault();
  }

  marcarTodosCheck() {
    if (this.marcarTodos) {
      this.marcarTodos = false;

      this._gdCompilacao.forEach(linha => {
        linha.checkMarcar = false;
      });

    } else {
      this.marcarTodos = true;

      this._gdCompilacao.forEach(linha => {
        linha.checkMarcar = true;
      });
    }
  }

  hide() {
    this.modalCompilacaoHarbourRepositorio.hide();
  }

  telaDeSwitch(callback: any) {
    this.callback = callback;

    this.filtroCommand = "SWITCH";
    this.alteraTitulo();
    this.atualizarGrid();
  }

  telaDeCheckout(callback: any) {
    this.callback = callback;

    this.filtroCommand = "CHECKOUT";
    this.alteraTitulo();
    this.atualizarGrid();
  }

  alteraTitulo() {
    this.titulo = "Tela de " + this.filtroCommand;
  }


  async atualizarGrid() {
    let filtros = new Array();

    this.modalCompilacaoHarbourRepositorio.show();

    this.carregando = true;

    try {

      filtros.push(new Filtro(FiltroConst.COMPILACAO_COMMAND, this.filtroCommand.toString()));
      let res = await this._compilacaoHarbourService.verificarEstadoCompilacao(filtros);

      let estados = res.data.body.map((row: any) => Object.assign(new Array(), row));

      this._gdCompilacao = estados;
      this.carregando = false;
      this.validaMarcaTodos();

    } catch (error) {
      console.error(error);
    }
  }

  async acaoBotaoConfirmar() {

    if (!this.nenhumProjetoFoiMarcado()) {
      await this._alertService.question("CONFIRMAÇÃO", "Deseja compilar os projetos marcados?",() => this.compilar())
    }
  }

  nenhumProjetoFoiMarcado(): Boolean{
    let check = true;
    this._gdCompilacao.forEach(linha => {
      if (linha.checkMarcar) {
        check = false;
      }
    });
    if(check){
      this._alertService.message("Atenção", "Marque ao menos um projeto");
    }

    return check;
  }

  compilar() {
    this.compilaMarcados();
  }

  compilaMarcados() {

    this._gdCompilacao.forEach(async linha => {
      if (linha.check) {
        try {
          await this._compilacaoHarbourService.compilarPorId(linha.id.toString(), 0);
          this.atualizarGridTelaAnterior();
        } catch (error) {
          console.error(error);
        }
      }
    });
    this.fecharTela();

  }

  fecharTela() {
    this.callback(false);
    this.modalCompilacaoHarbourRepositorio.hide();
  }

  atualizarGridTelaAnterior() {
    this.callback(true);
    this.modalCompilacaoHarbourRepositorio.hide();
  }

  validaMarcaTodos() {
    let itensTotal: number = this._gdCompilacao.length;
    let itens: number = 0;

    this._gdCompilacao.forEach(linha => {
      if (linha.check) {
        itens++;
      }
    });

    if (itensTotal == itens) {
      this.marcarTodos = true;
    } else {
      this.marcarTodos = false;
    }

  }

  chkMarcar_change(row: any) {
    this._gdCompilacao.forEach(linha => {
      if (linha.id == row.id) {
        if (linha.checkMarcar) {
          linha.checkMarcar = false;
        } else {
          linha.checkMarcar = true;
        }
      }
    });
  }

}
