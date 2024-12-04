import { Component, HostListener, OnInit, ViewChild } from '@angular/core';

import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { Router } from '@angular/router';
import { CompilacaoHarbourService } from 'src/app/service/web/compilacao-harbour.service';
import { CardComponent } from 'src/app/shared/card/card.component';
import { AmfUtil } from 'src/app/util/amf-util';
import { VisualizarProblemaCompilacaoHarbourComponent } from './modal/visualizar-problema-compilacao-harbour/visualizar-problema-compilacao-harbour.component';
import { CompilacaoHarbourRepositorioComponent } from './modal/compilacao-harbour-repositorio/compilacao-harbour-repositorio.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-compilar-versao-harbour-melhorada',
  templateUrl: './compilar-versao-harbour-melhorada.component.html',
  styleUrls: ['./compilar-versao-harbour-melhorada.component.scss']
})

export class CompilarVersaoHarbourMelhoradaComponent {
  @ViewChild('modalVisualizarProblemasCompilacaoHarbour') modalVisualizarProblemasCompilacaoHarbour!: VisualizarProblemaCompilacaoHarbourComponent;
  @ViewChild('modalCompilacaoHarbourRepositorio') modalCompilacaoHarbourRepositorio!: CompilacaoHarbourRepositorioComponent;

  rowsVersaoHarbour = new Array<any>();

  
  selectAberto: boolean = false;

  filtros = new Array();
  valorFiltro = new Array();

  _gdCompilacao = new Array();
  dataInicioCompilacao: string = "";

  marcarTodos: boolean = false;
  rebuildTodos: boolean = false;

  carregando: boolean = true;
  versoesCompilacao: string = "";
  usuarioDesenvolvimento: boolean = false;
  filtrosComponente = new Array();

  filtroPor = new Array();
  filtroValor = new Array();
  indexFiltroSelecionado = new Array();
  quantidadeLinhaFiltro = new Array({index: 0});

  filtroProduto = "";
  filtroUm =  "";
  filtroValido = false;
  filtroSelecionados = new Array()

  visible = false;
  cardName: string = "compilar-versao-harbour-melhorada"

  constructor(private _compilacaoHarbourService: CompilacaoHarbourService,
              private _alertService: AlertService,
              private  _notificationService: NotificationService,
              private _cardManagerService: CardmanagerService) {}

  open(){
    this.carregarFiltros();
    this.atualizarGrid();
    this.visible = true
  }

  adicionarLinha(){
    if(!this.filtroValor[this.quantidadeLinhaFiltro.length - 1])
      return

    this.quantidadeLinhaFiltro.push({index: this.quantidadeLinhaFiltro.length})
  }

  removerLinha(indexRow: number){
    if(this.quantidadeLinhaFiltro.length == 1)
      return;

    this.quantidadeLinhaFiltro.splice(indexRow, 1);

    if(this.filtroValor[indexRow]){
      this.filtroValor[indexRow].forEach((valor: any) => {
        valor.selected = false;
      });
      this.filtroValor.splice(indexRow, 1);
    }

    this.filtroSelecionados.splice(indexRow,1);
  }

  async selecionarFiltro(indexValor: any, indexRow: number){
    if(!indexValor){
      this.filtroValor.splice(indexRow, 1);
      return;
    }
    this.filtroSelecionados[indexRow] = {indexValor: indexValor};
    this.filtroValor[indexRow] = this.filtros[indexValor].values;
  }

  marcarTodosCheck() {
    if (this.marcarTodos) {
      this.marcarTodos = false;
      this._gdCompilacao.forEach(linha => {
        linha.checkRebuild = false;
      });

    } else {
      this.marcarTodos = true;
      this._gdCompilacao.forEach(linha => {
        linha.checkRebuild = true;
      });

    }
  }

  rebuildTodosCheck() {
    if (this.rebuildTodos) {
      this.rebuildTodos = false;

      this._gdCompilacao.forEach(linha => {
        linha.checkRebuild = false;
        linha.rebuild = 0;
      });
    } else {
      this.rebuildTodos = true;
      this._gdCompilacao.forEach(linha => {
        linha.checkRebuild = true;
        linha.rebuild = 1;
      });
    }
  }

  private botaoMarcarTodos(marcar: boolean) {
    this.marcarTodos = marcar;
  }

  async atualizarGrid() {
    let filtros = new Array();

    try {
      this.carregando = true;

      filtros.push(new Filtro(FiltroConst.COMPILACAO_TIMESTAMP, this.dataInicioCompilacao.toString()));

      if(this.filtroSelecionados.length > 0){
        this.obterValorSelecionado().forEach((filtro) =>{
          filtros.push(new Filtro(filtro.code, filtro.valor.toString()));
        });
      }

      let res = await this._compilacaoHarbourService.verificarEstadoCompilacao(filtros);

      if(AmfUtil.validarResponse(res)){
        let estados = res.data.body.map((row: any) => Object.assign(new Array(), row));
        this.carregando = false;
        this._gdCompilacao = estados;
      }

      this.botaoMarcarTodos(false);

      this._notificationService.success(NotificationConst.TITLE_SUCCESS, "A grid foi atualizada");
      await this._notificationService.success("Grid Atualizada", "A grid foi atualizada");

    } catch (error: any) {
      this.carregando = false;
      console.error(error);
      await this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private obterValorSelecionado(){
    let arrayFiltro = new Array();
    let valorRegExp = "";

    this.filtros.forEach(filtro => {
      this.filtroSelecionados.forEach(filtroSelecionado => {
        if(filtro.index == filtroSelecionado.indexValor){
          if(filtro.code != "17023"){
            if (filtro.values.length > 0) {
              filtro.values.forEach((valor: any) => {
                if (valor.texto) {
                  if (valor.selected) {
                    valorRegExp = valorRegExp == ""? "^" + valor.texto: valorRegExp +  "$|^" + valor.texto;
                  }
                }
              });
              if(valorRegExp != ""){
                arrayFiltro.push({code: filtro.code,valor: valorRegExp + "$"});
                valorRegExp = "";
              }
            }
          }else{
            arrayFiltro.push({code: filtro.code,valor: this.filtroProduto});
          }
        }
      });
    });
    return arrayFiltro;
  }

  private nenhumProjetoFoiMarcado(): boolean {
    let idVersion = new Array();
    this.versoesCompilacao = "";
    this._gdCompilacao.forEach(linha => {
      if (linha.checkMarcar && idVersion.indexOf(linha.idVersion) < 0) {
        idVersion.push(linha.idVersion);
      }
    });

    if (idVersion.length == 0) {
      this._alertService.message("Atenção", "Marque ao menos um projeto");
      return true;
    }

    this.versoesCompilacao = idVersion.join(",");
    return false;
  }

  compilar() {
    if (!this.nenhumProjetoFoiMarcado()) {
      this.compilaMarcados();
    }
  }

  private async compilaMarcados() {
    let listaIdCheckRebuild = new Array();
    let listaIdSemRebuild = new Array();

    this._gdCompilacao.forEach(linha => {
      if (linha.checkMarcar) {
        if (linha.checkRebuild) {
          listaIdCheckRebuild.push(linha.id.toString());
          if (linha.compiler == "XHARBOUR SQLRDD") {
            if (linha.name == "TRUNK") {
              listaIdCheckRebuild.push("807");
            } else if (linha.name == "BETA") {
              listaIdCheckRebuild.push("808");
            } else if (linha.name == "OK") {
              listaIdCheckRebuild.push("809");
            } else if (linha.name == "SUPER_OK") {
              listaIdCheckRebuild.push("810");
            } else {
              listaIdCheckRebuild.push("828");
            }
          }
        } else {
          listaIdSemRebuild.push(linha.id.toString());
          if (linha.compiler == "XHARBOUR SQLRDD") {
            if (linha.name == "TRUNK") {
              listaIdSemRebuild.push("807");
            } else if (linha.name == "BETA") {
              listaIdSemRebuild.push("808");
            } else if (linha.name == "OK") {
              listaIdSemRebuild.push("809");
            } else if (linha.name == "SUPER_OK") {
              listaIdSemRebuild.push("810");
            } else {
              listaIdSemRebuild.push("828");
            }
          }
        }
      }
    });

    if (listaIdCheckRebuild.length > 0) {
      try {
        await this._compilacaoHarbourService.compilarPorId(listaIdCheckRebuild.toString(), 1);
        this.atualizarGrid();
      } catch (error: any) {
        await this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
        console.error(error);
      }
    }

    if (listaIdSemRebuild.length > 0) {
      try {
        await this._compilacaoHarbourService.compilarPorId(listaIdSemRebuild.toString(), 0);
        this.atualizarGrid();
      } catch (error: any) {
        await this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
        console.error(error);
      }
    }
  }

  async finalizarProcessos_click() {
    let listaIdCheck = new Array();

    this._gdCompilacao.forEach(linha => {
      if (linha.checkMarcar) {
        listaIdCheck.push(linha.id.toString());
      }
    });

    if (listaIdCheck.length == 0) {
      await this._alertService.message("Atenção", "Nenhum produto marcado. Por favor, verifique");
      return;
    }

    await this._alertService.questionYesNo("Atenção", "Deseja mesmo FINALIZAR os processos selecionados?", () => this.finalizarProcessos(listaIdCheck), null);
  }

  private async finalizarProcessos(listaIdCheck: any[]) {
    try {
      await this._compilacaoHarbourService.finalizarProcessos(listaIdCheck);
      this.atualizarGrid();
    } catch (error: any) {
      await this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
      console.error(error);
    }
  }

  atualizarCompilar() {
    if (!this.nenhumProjetoFoiMarcado()) {
      this.atualizarRepositorio();
    }
  }

  private async atualizarRepositorio() {
    try {
      await this._compilacaoHarbourService.atualizarRepositorio(this.versoesCompilacao);
      this.compilaLibs();
    } catch (error: any) {
      await this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
      console.error(error);
    }
  }

  private async compilaLibs() {
    try {
      await this._compilacaoHarbourService.compilarLibs(this.versoesCompilacao);
      this.compilaMarcados();
    } catch (error: any) {
      await this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
      console.error(error);
    }
  }

  regerarCompilar() {
    if (!this.nenhumProjetoFoiMarcado()) {
      this.setaRebuild();
    }
  }

  private setaRebuild() {
    this._gdCompilacao.forEach(linha => {
      if (linha.checkMarcar) {
        linha.checkRebuild = true;
      }
    });
    this.atualizarRepositorio();
  }

  private cmbFiltroLabel_labelFunction(item: any) {
    return item.texto;
  }

  private cmbFiltroValor_labelFunction(item: any) {
    return item.texto.toString().length > 17 ? item.texto.toString().substr(0, 17) : item.texto;
  }

  private converterDataHora(item: Object) {
    if (item) {
      let dataAtual = new Date();
      let data: string = (dataAtual.getDate() > 9 ? dataAtual.getDate() : '0' + dataAtual.getDate()) + '/' + ((dataAtual.getMonth() + 1) > 9 ? dataAtual.getMonth() + 1 : '0' + (dataAtual.getMonth() + 1)) + '/' + dataAtual.getFullYear();
      let hora: string = dataAtual.getHours() + ":" + dataAtual.getMinutes() + ":" + dataAtual.getSeconds();
      return data + " " + hora;
    } else {
      return "";
    }
  }

  private usuarioDoDesenvolvimento() {
    return this.usuarioDesenvolvimento;
  }

  private habilitaMarcar(command: String) {
    return (command == "COMPILE" || command == "ZIP" || command == "UPDATE");
  }

  visualizarProblemaCompilacaoHarbour(id: number) {
    this.modalVisualizarProblemasCompilacaoHarbour.obterStatus(id)
  }

  telaDeSwitch() {
    this.modalCompilacaoHarbourRepositorio.telaDeSwitch((atualiza: any) => atualiza ? this.atualizarGrid() : null);
  }

  telaDeCheckout() {
    this.modalCompilacaoHarbourRepositorio.telaDeCheckout((atualiza: any) => atualiza ? this.atualizarGrid() : null);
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

  chkRebuild_change(row: any) {
    this._gdCompilacao.forEach(linha => {
      if (linha.id == row.id) {
        if (linha.checkRebuild) {
          linha.checkRebuild = false;
        } else {
          linha.checkRebuild = true;
        }
      }
    });
  }

  private async carregarFiltros() {
    try {
      let res = await this._compilacaoHarbourService.listarFiltros();
      this.construirSerlectFiltro(res);
    } catch (error: any) {
      console.error(error);
      await this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  private construirSerlectFiltro(res: any) {
    let filtrosBanco = Object.assign(new Array(), res.data.body);

    let filtrosMultiSelect = filtrosBanco;
    if (filtrosMultiSelect.length > 0) {
      filtrosMultiSelect[0] = null;
    }

    this.valorFiltro[0] = {texto: 0};
    this.valorFiltro[1] = filtrosBanco[1];
    this.valorFiltro[2] = filtrosBanco[2];
    this.valorFiltro[3] = filtrosBanco[3];
    this.valorFiltro[4] = filtrosBanco[4];
    this.valorFiltro[5] = filtrosBanco[5];
    this.valorFiltro[6] = filtrosBanco[6];
    this.valorFiltro[7] = filtrosBanco[7];
    this.valorFiltro[8] = filtrosBanco[8];
    this.valorFiltro[9] = filtrosBanco[9];
    this.valorFiltro[10] = filtrosBanco[10];

    this.filtros[0] = { index: 0, code: FiltroConst.COMPILACAO_OUTPUTFILE_REGEXP, label: 'Produto', values: '' }
    this.filtros[1] = { index: 1, code: FiltroConst.COMPILACAO_OUTPUTTYPE_REGEXP, label: 'Tipo',values: filtrosBanco[1] }
    this.filtros[2] = { index: 2, code: FiltroConst.COMPILACAO_NAME_REGEXP, label: 'Versão',values: filtrosBanco[2] }
    this.filtros[3] = { index: 3, code: FiltroConst.COMPILACAO_TIMESTAMP_REGEXP, label: 'Data Compilação',values: filtrosBanco[3] }
    this.filtros[4] = { index: 4, code: FiltroConst.COMPILACAO_PRIORITY_REGEXP, label: 'Prioridade',values: filtrosBanco[4] }
    this.filtros[5] = { index: 5, code: FiltroConst.COMPILACAO_STATE_REGEXP, label: 'Status',values: filtrosBanco[5] }
    this.filtros[6] = { index: 6, code: FiltroConst.COMPILACAO_REVISION_REGEXP, label: 'revisão',values: filtrosBanco[6] }
    this.filtros[7] = { index: 7, code: FiltroConst.COMPILACAO_OPERATINGSYSTEM_REGEXP, label: 'Sistema Operacional',values: filtrosBanco[7] }
    this.filtros[8] = { index: 8, code: FiltroConst.COMPILACAO_COMPILER_REGEXP, label: 'Compilador',values: filtrosBanco[8] }
    this.filtros[9] = { index: 9, code: FiltroConst.COMPILACAO_COMMAND_REGEXP, label: 'Comando',values: filtrosBanco[9] }
    this.filtros[10] = { index: 10, code: FiltroConst.COMPILACAO_RESULT_REGEXP, label: 'Resultado',values: filtrosBanco[10] }

    this.filtros.forEach(element => {
      if (element.values) {
        element.values.forEach((valor: any) => {
          valor['selected'] = false;
        });
      }
    });
  }

  onClose(){
    this.visible = false;
    this._cardManagerService.removeCard(this.cardName);
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.visible && this._cardManagerService.getLastCard() === this.cardName)
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.onClose();
        return;
      }
  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
