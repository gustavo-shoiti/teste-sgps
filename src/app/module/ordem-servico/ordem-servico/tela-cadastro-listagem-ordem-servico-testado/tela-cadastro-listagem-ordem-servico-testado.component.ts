import { Component, ElementRef, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { OSTestada } from 'src/app/model/web/ostestada';
import { OSTestadaObservacao } from 'src/app/model/web/ostestada-observacao';
import { SubirVersaoOs } from 'src/app/model/web/SubirVersaoOs';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { PesoTesteOsService } from 'src/app/service/web/peso-teste-os.service';
import { SubirVersaoOsService } from 'src/app/service/web/subir-versao-os.service';
import { TracService } from 'src/app/service/web/trac.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { PermissionUtil } from 'src/app/util/permission-util';

import { OrdemServicoComponent } from '../ordem-servico.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-tela-cadastro-listagem-ordem-servico-testado',
  templateUrl: './tela-cadastro-listagem-ordem-servico-testado.component.html',
  styleUrls: ['./tela-cadastro-listagem-ordem-servico-testado.component.scss']
})
export class TelaCadastroListagemOrdemServicoTestadoComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;
  @ViewChild("cvTeste") cvTeste!: ElementRef;
  @ViewChild("cvSubirVersao") cvSubirVersao!: ElementRef;

  telaAnterior!: OrdemServicoComponent;

  irParaAbaSubirVersao: boolean = false;
  fecharTelaOrdemServico: boolean = false;
  imprimirOSEmSeguida: boolean = false;
  jaFoiAberta: boolean = false;
  ticketPossuiRevisao: boolean = false;
  ticketFoiTestado: boolean = false;
  apenasVisualizar: boolean = false;
  salvando: boolean = false;

  btnVisible: boolean = false;
  btnDisable: boolean = false;
  permissaoInserirSubirOS: boolean = false;
  permissaoVisualizarSubirOS: boolean = false;
  permissaoExcluirSubirOS: boolean = false;

  idOrdemServico: string = "";
  btnMsg: string = "";
  abaSelecionada: string = "";


  cmbVersao: string = "";
  txtTesteAutomatizado: string = "";

  txtPP: string = "";
  txtP: string = "";
  txtM: string = "";
  txtG: string = "";
  txtGG: string = "";

  _gdOrdemServicoTestado = new Array();
  subirVersaoOSRemovidos = new Array();
  _cmbStatus = new Array();
  _cmbVersao = new Array();
  _gdSubirVersaoOs = new Array();

  cmbStatus: String = "";
  txtMotivoSubirVersao: String = "";

  _status: any[] =  new Array();

  osTestadaObservacao = new OSTestadaObservacao();
  callback: Function = new Function();

  constructor(private _usuarioStorage: UsuarioStorageService,
              private _alertService: AlertService,
              private _notificacaoService: NotificationService,
              private _subirVersaoOsService: SubirVersaoOsService,
              private _tracService: TracService,
              private _ordemServicoService: OrdemServicoService,
              private _pesoTesteOSService: PesoTesteOsService,
              private _cardManagerService: CardmanagerService) { }
  open(callback?: Function){
    this.modal.show();
    this._cardManagerService.addCard("modalCadastroListagemOrdemServicoTestado")

    this.callback = callback || new Function();
    this.listarTicketTestado();
    this.subirVersaoOSRemovidos = new Array();

    this.btnVisible = !PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'OrdemDeServicoTeste', 'inserir');

    if(!this.ticketPossuiRevisao){
      this.btnMsg = "Apenas pode marcar como testado O.S que possuí revisão no TRAC";
    }

    if(this.irParaAbaSubirVersao && !this.ticketFoiTestado && this.ticketPossuiRevisao){
      this._alertService.message(NotificationConst.TITLE_ATENCAO,"Apenas pode subir versão caso tenha feito teste!");
    }

    this.listarPesos()
    this.listarStatus();
    this.listarVersoes();

    this.permissaoInserirSubirOS = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'situacaoOSSubirVersao', 'inserir');
    this.permissaoVisualizarSubirOS = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'situacaoOSSubirVersao', 'listar') || this.permissaoInserirSubirOS;
    this.permissaoExcluirSubirOS = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'situacaoOSSubirVersao', 'excluir') && this.permissaoVisualizarSubirOS;

    if(this.irParaAbaSubirVersao){
      this.abaSelecionada = "cvSubirVersao";
      this.cvSubirVersao.nativeElement.click();
      return
    }

    this.abaSelecionada = "cvTeste";
    this.cvTeste.nativeElement.click();

  }

  private async listarStatus(){
    try {
      let res = await this._subirVersaoOsService.listarStatus();
      if(AmfUtil.validarResponse(res)){
        this._status = res.data.body;
        this._cmbStatus = res.data.body.map(
          (item: any) => new Option(`${item.descricao}`, item.id)
        );
      }
    } catch (error: any) {
      console.error(error.message);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarVersoes(){
    try {
      let res = await this._tracService.listarVersionTrac();
      if(AmfUtil.validarResponse(res)){
        this._cmbVersao = Object.assign(new Array(), res.data.body);
        this.cmbVersao = "";

        this._cmbVersao = res.data.body.map(
          (item: any) => new Option(`${item.name}`, item.name)
        );
      }
    } catch (error: any) {
      console.error(error.message);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarTicketTestado(){
    try {
    let res = await this._ordemServicoService.listarTicketTestado(Number(this.idOrdemServico));
      if(AmfUtil.validarResponse(res)){
        this._gdOrdemServicoTestado = Object.assign(new Array(), res.data.body);
      }
      this.localizarObservacao();
    } catch (error: any) {
      console.error('error', error.message);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async localizarObservacao(){
    try {
      let res = await this._ordemServicoService.localizarObservacaoOSTestada(this.idOrdemServico)
        if(AmfUtil.validarResponse(res)){
          this.osTestadaObservacao = Object.assign(OSTestadaObservacao, res.data.body);
          this.txtTesteAutomatizado = this.osTestadaObservacao.observacao.toString();
        }
      this.listarSubirVersao(this.idOrdemServico);
    } catch (error: any) {
      console.error(error)
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarSubirVersao(idOrdemServico: String){
    try {
    let res = await this._subirVersaoOsService.listar(idOrdemServico);
      if(AmfUtil.validarResponse(res)){
        this._gdSubirVersaoOs = Object.assign(new Array(), res.data.body);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarPesos(){
    this.btnMsg = "Descrição não definida";

    try {
      let res = await this._pesoTesteOSService.listar();
      if(AmfUtil.validarResponse(res)){
        let pesos = Object.assign(new Array(), res.data.body);

        pesos.forEach((peso: any) => {
          if(peso.descricao.length > 0){
            switch(peso.tipo){
              case "PP": {
                this.txtPP = peso.descricao;
                break;
              }
              case "P": {
                this.txtP = peso.descricao;
                break;
              }
              case "M": {
                this.txtM = peso.descricao;
                break;
              }
              case "G": {
                this.txtG = peso.descricao;
                break;
              }
              case "GG":{
                this.txtGG = peso.descricao;
                break;
              }
            }
          }
        });
      }
    } catch (error: any) {
      console.error(error.message);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  adicionarTestado(tamanho: string){
    this.btnDisable = true;

    setTimeout(() => {
      this.btnDisable = false;
    }, 1000);
    let data = new Date();

    let osTestada: OSTestada = new OSTestada();

    let hora = data.getHours() > 9 ?  data.getHours() : "0" + data.getHours().toString();
    let minutos = data.getMinutes() > 9 ? data.getMinutes() : "0" + data.getHours().toString();
    let segundos = data.getSeconds() > 9 ? data.getSeconds() : "0" + data.getSeconds().toString();

    osTestada.fkIdOrdemServico = Number (this.idOrdemServico);
    osTestada.data = DateField.dateToString(data,"yyyy-mm-dd") || '';
    osTestada.hora = hora + ':' + minutos + ':' + segundos;
    osTestada.tamanho = tamanho;
    osTestada.fkIdUsuario = this._usuarioStorage.get().id;
    osTestada.codigoTecnico = this._usuarioStorage.get().tabven.codigo;
    osTestada.nomeTecnico = this._usuarioStorage.get().tabven.nome;

    this._gdOrdemServicoTestado.push(osTestada);
    this._gdOrdemServicoTestado = [... this._gdOrdemServicoTestado];
  }

  excluirOrdemServicoTestado(row: any){
    this._gdOrdemServicoTestado.splice(this._gdOrdemServicoTestado.indexOf(row),1);
    this._gdOrdemServicoTestado = [... this._gdOrdemServicoTestado]
  }

  async perguntarAnexoTeste(){
    let valorColuna: String = "";

    await this._alertService.questionYesNo("Caso de teste", "Seu caso de teste foi anexado?",() => {
      valorColuna="Sim";
      this.setCasoteste(valorColuna)
    }, () => {
      valorColuna="Não";
      this.setCasoteste(valorColuna)

    }, "Sim", "Não");
  }

  private setCasoteste(valorColuna: String){
    for (let i = 0; i < this._gdOrdemServicoTestado.length; i++) {
      if(!this._gdOrdemServicoTestado[i].id){
          this._gdOrdemServicoTestado[i].casoTeste = valorColuna;
          this._gdOrdemServicoTestado[i].id = 0;
      }
    }
    this.salvar();
  }

  private async salvar(){
    await this.salvarOSTestadaObservacao();
    try {
      await this._ordemServicoService.excluirTesteOS(this.idOrdemServico);

      if(this._gdOrdemServicoTestado.length > 0){
        await this.inserirTeste();
      } else {
        this.callback(this._gdOrdemServicoTestado);
        this.jaFoiAberta = true;
        this.telaAnterior.salvar(false)
        this.modal.hide();
      }
    } catch (error: any) {
      console.error(error.message);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
    this.limpar()
  }

  private async inserirTeste(){
    try {
      await this._ordemServicoService.inserirTeste(this._gdOrdemServicoTestado);
      this.callback(this._gdOrdemServicoTestado);
      if(this.fecharTelaOrdemServico){
        this.jaFoiAberta = true;
        this.telaAnterior.salvar(false)

      }
      this.modal.hide();
    } catch (error: any) {
      console.error(error.message);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
    this.limpar()
  }

  private async salvarOSTestadaObservacao(){
    this.osTestadaObservacao.fkIdOrdemServico = Number( this.idOrdemServico);
    this.osTestadaObservacao.observacao = this.txtTesteAutomatizado;

    try {
      await this._ordemServicoService.salvarobservacaoOSTestada(this.osTestadaObservacao);
    } catch (error: any) {
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      console.error(error.message);
    }

  }

  excluirSubirVersaoOs(row: any){
    this.subirVersaoOSRemovidos.push(row);
    this._gdSubirVersaoOs.splice(this._gdSubirVersaoOs.indexOf(row),1);
    this._gdSubirVersaoOs = [... this._gdSubirVersaoOs];
  }


  async adicionarSubirVersao(){
    if(this.cmbStatus == "" || this.cmbVersao == "" || this.txtMotivoSubirVersao == ""){
      await this._notificacaoService.warning(NotificationConst.TITLE_WARNING,"Campos status, versão e motivo são obrigatorios.");
      return;
    }else if(this.txtMotivoSubirVersao.length < 6){
      await this._notificacaoService.warning(NotificationConst.TITLE_WARNING,"Campos motivo deve ter no minimo 6 caracteres.");
      return;
    }

    let dataAtual = new Date();

    let hora = dataAtual.getHours() > 9 ?  dataAtual.getHours() : "0" + dataAtual.getHours().toString();
    let minutos = dataAtual.getMinutes() > 9 ? dataAtual.getMinutes() : "0" + dataAtual.getHours().toString();
    let segundos = dataAtual.getSeconds() > 9 ? dataAtual.getSeconds() : "0" + dataAtual.getSeconds().toString();

    let data = DateField.dateToString(dataAtual,"yyyy-mm-dd") + " " + hora + ":" + minutos + ":" + segundos;
    let subirVersaoOs: SubirVersaoOs = new SubirVersaoOs();
    let cmbStatus = this._status.find(status => status.id == this.cmbStatus);

    subirVersaoOs.fkIdOrdemServico = Number (this.idOrdemServico);
    subirVersaoOs.fkIdUsuario = this._usuarioStorage.get().id;
    subirVersaoOs.fkIdWebStatusSubirVersao =  cmbStatus.id;
    subirVersaoOs.status = cmbStatus.descricao;
    subirVersaoOs.versao = this.cmbVersao;
    subirVersaoOs.dataHora = data;
    subirVersaoOs.motivo = this.txtMotivoSubirVersao;
    subirVersaoOs.id = 0;

    subirVersaoOs.codigoTecnico = this._usuarioStorage.get().tabven.codigo;
    subirVersaoOs.nomeTecnico = this._usuarioStorage.get().tabven.nome;

    this._gdSubirVersaoOs.push(subirVersaoOs);
    this._gdSubirVersaoOs = [... this._gdSubirVersaoOs];
    this.limpar();
  }

  async salvarSubirVersao(){
    this.salvando = true;
    if(this._gdSubirVersaoOs.length > 0 || this.subirVersaoOSRemovidos.length > 0){
      try {
        await this._subirVersaoOsService.salvar(this._gdSubirVersaoOs, this.subirVersaoOSRemovidos);
        this.subirVersaoOSRemovidos = new Array();
        this.jaFoiAberta = true;
        this.telaAnterior.salvar(false, this.imprimirOSEmSeguida)

        this.modal.hide();
      } catch (error: any) {
        console.error(error);
        await this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }else{
      this.modal.hide();
    }
    this.limpar()
    this.salvando = false;
  }

  onClose(){
    this.modal.hide();
    this._cardManagerService.removeCard("modalCadastroListagemOrdemServicoTestado")
  }

  responderSolicitacaoSubirVersaoOs(versao: string){
    this.cmbVersao = versao;
  }

  private limpar(){
    this.txtMotivoSubirVersao = "";
    this.cmbStatus = "";
    this.cmbVersao = "";
    this.jaFoiAberta = false;
  }

  mudarAba(aba: string){
    this.abaSelecionada = aba
  }

}
