import { Component, ViewChild} from '@angular/core';
import { Usuario } from 'src/app/model/web/usuario';
import { Departamento } from 'src/app/model/web/departamento';
import { DepartamentoService } from 'src/app/service/web/departamento.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { Parametro } from 'src/app/model/web/parametro';
import { NotificationConst } from 'src/app/const/notification-const';
import { PermissionUtil } from 'src/app/util/permission-util';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { ParametroConst } from 'src/app/const/parametro-const';
import { TipoAtendimento } from 'src/app/const/tipo-atendimento';
import { ObjetoUtil } from 'src/app/service/util/objeto-util';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { Router } from '@angular/router';
import { EspecialidadeTecnicoService } from 'src/app/service/web/especialidade-tecnico.service';
import { MonitorOperacaoAtendimentoService } from 'src/app/service/web/monitor-operacao-atendimento.service';
import { MonitorOperacaoAgendamentoService } from 'src/app/service/web/monitor-operacao-agendamento.service';
import { ModalAtendimentoOrdemServicoComponent } from './modal-atendimento-ordem-servico/modal-atendimento-ordem-servico.component';
import { HomeComponent } from 'src/app/component/home/home.component';

@Component({
  selector: 'app-monitor-operacoes',
  templateUrl: './monitor-operacoes.component.html',
  styleUrls: ['./monitor-operacoes.component.scss']
})

export class MonitorOperacoesComponent {

  @ViewChild('modalAtendimentoOS') modalAtendimentoOS!: ModalAtendimentoOrdemServicoComponent;

  usuario: Usuario;

  _especialidade = new Array();
  _departamentos = new Array();
  _cmbDepartamentos = new Array();
  _gdAtendimentos = new Array();
  _gdAgendamentos = new Array();

  parametro: Parametro[];

  atendimentosVisiveis: Boolean = false;
  fazendoChamada:Boolean = false;
  monitorOperacaoListarOutros: boolean =  false;
  ordemServicoAlterar: boolean = false;
  ordemServicoAlterarOutros: boolean = false;
  consideraMonitorOperacoes: boolean = false;
  visible: boolean = false;

  cmbDepartamentos: String = "";

  retornoProgramadoImg = "./assets/icon/monitor-operacoes/retorno_programado.png";
  suporteRemotoImg = "./assets/icon/monitor-operacoes/vnc.png";
  telefoneImg = "./assets/icon/monitor-operacoes/ligacao.png";
  webChatImg = "./assets/icon/monitor-operacoes/livehelp.png";
  whatsappImg = "./assets/icon/monitor-operacoes/whatsapp.png";
  retornoImg = "./assets/icon/monitor-operacoes/retorno.png"

  pesoDesativado = "./assets/icon/monitor-operacoes/estrela_cinza.png";
  pesoUm = "./assets/icon/monitor-operacoes/estrela_verde.png";
  pesoDois = "./assets/icon/monitor-operacoes/estrela_amarela.png";
  pesoTres = "./assets/icon/monitor-operacoes/estrela_vermelha.png";

  atualizarMonitor = "./assets/icon/monitor-operacoes/status.png"

  constructor(private _especialidadeTecnicoService: EspecialidadeTecnicoService,
    private _departamentoService: DepartamentoService,
    private _monitorOperacaoAtendimentoService: MonitorOperacaoAtendimentoService,
    private _usuarioStorage: UsuarioStorageService,
    private _notificacaoService: NotificationService,
    private _parametroStorageService: ParametroStorageService,
    private _monitorOperacoesAgendamentoServicer: MonitorOperacaoAgendamentoService,
    private _homeComponent: HomeComponent) {
    this.usuario = this._usuarioStorage.get();
    this.parametro = this._parametroStorageService.get();
  }

  open(){
    this.visible = true;
    this.parametros();
    this.listarEspecialidade();
    this.mostrarAtendimentos();
    this.listaAgendamentoTecnico();
        // this.modalAtendimentoOS.open()
  }

  private parametros(){

    this.monitorOperacaoListarOutros = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'MonitorDeOperacoes', 'listarOutros');
    this.ordemServicoAlterar = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'OrdemDeServico', 'alterar');
    this.ordemServicoAlterarOutros = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'OrdemDeServico', 'alterarOutros');
  }

  private async listarEspecialidade() {
    try {
      let res = await this._especialidadeTecnicoService.listar(new Array());

      if (AmfUtil.validarResponse(res)) {
        this._especialidade = Object.assign(new Array(), res.data.boldy);
      }
      this.listarDepartamentos();
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarDepartamentos() {
    try {
      let res = await this._departamentoService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
       let departamentos = new Array();
       departamentos.push({ 
          id: 0,
          nome: "Todos" 
        });

        res.data.body.forEach((departamento: Departamento) => {
          departamentos.push({
            tipo: "D",
            id: departamento.id,
            nome: departamento.nome
          });
        });

        for (let i = 0; i < this._especialidade.length; i++) {
          departamentos.push({
            tipo: "E",
            id: this._especialidade[i].id,
            nome: this._especialidade[i].descricao
          })
        }
        this._departamentos = departamentos;

        this._cmbDepartamentos = this._departamentos.map(
          departamento => new Option(`${departamento.id} - ${departamento.nome}`, departamento.id)
        );
        this.cmbDepartamentos = String(0);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private mostrarAtendimentos(): void {
    if (!this.atendimentosVisiveis) {
      this.atendimentosVisiveis = true;
    } else {
      this.atendimentosVisiveis = false;
    }
    this.reiniciarAtualizacaoMonitor();
  }

  private reiniciarAtualizacaoMonitor() {
    this.pararAtualizacaoMonitor();
    this.iniciarAtualizacaoMonitor();
  }

  private pararAtualizacaoMonitor(){
    // clearInterval(idSetInterval);
  }

  // clearInterval(idSetInterval){

  // }

  private iniciarAtualizacaoMonitor(){
    const UM_SEGUNDO: number = 100000;

    this.atualizarMonitorComTempoDaTelaAtualizar(UM_SEGUNDO);

    let parametro: Parametro = this.parametro.find((parametro: Parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_MONITOR_OPERACAO) || new Parametro();

    let intervaloAtualizaMonitor: string = parametro.valorParametro;

    if(Number(intervaloAtualizaMonitor) < 30){
      intervaloAtualizaMonitor = "30";
    }
    
    if(this.usuario.atualizarMonitor == "N"){
      // ckAtualizaMonitor.selected = false;
      // atualizaMonitor.visible = true;
      this._notificacaoService.success("Sucesso","Monitor Atualizado");
      this.pararAtualizacaoMonitor();
    }
    else{
      // ckAtualizaMonitor.selected = true;
      // atualizaMonitor.visible = false;
      // idSetInterval = setInterval(atualizarMonitorComTempoDaTelaAtualizar, UM_SEGUNDO, intervaloAtualizaMonitor * 1000);
    }
  }

  private atualizarMonitorComTempoDaTelaAtualizar(milisegundos: number){
    if(!this.fazendoChamada){
      this.fazendoChamada = true;
      setInterval(() => {
        this.listaAgendamentoTecnico();
      }, milisegundos);
    }
  }
  async listaAgendamentoTecnico(){
    if(this.atendimentosVisiveis){
      let filtros = new Array();
      let filtroGeral = new Filtro;

      if(!this.monitorOperacaoListarOutros){
        filtroGeral = new Filtro( FiltroConst.MONITOR_OPERACOES_USUARIO_LOGADO, String(this.usuario.id ));
        filtros.push(filtroGeral);
      }
      let departamento = this._departamentos.find(depart => depart.id.toString() == this.cmbDepartamentos);

      if( Number(this.cmbDepartamentos) > 0){
        if(departamento.tipo == "D"){
          filtroGeral = new Filtro( FiltroConst.MONITOR_OPERACOES_ID_DEPARTAMENTO, departamento.id );
        }else if(departamento.tipo == "E" ) {
          filtroGeral = new Filtro( FiltroConst.MONITOR_OPERACOES_USUARIO_ESPECIALIDADE, departamento.id );
        }
        filtros.push( filtroGeral );
      }

      try {
        let res = await this._monitorOperacoesAgendamentoServicer.listar(filtros);
        this.fazendoChamada = true;
        if(AmfUtil.validarResponse(res)){
          this._gdAgendamentos = res.data.body;
        }
        this.listaTecnicoOS();
      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }

    }
  }

  private async listaTecnicoOS(){
    if( this.atendimentosVisiveis){
      let filtros = new Array<Filtro>();
      let filtroGeral = new Filtro;

      if(!this.monitorOperacaoListarOutros){
        filtroGeral = new Filtro( FiltroConst.MONITOR_OPERACOES_USUARIO_LOGADO, String( this.usuario.id ));
        filtros.push(filtroGeral)
      }

      let departamento = this._departamentos.find(depart => depart.id.toString() == this.cmbDepartamentos);

      if(this.cmbDepartamentos != ""){
        if(departamento.tipo == "D"){
          filtroGeral = new Filtro( FiltroConst.MONITOR_OPERACOES_ID_DEPARTAMENTO, departamento.id );
        } else if(departamento.tipo == "E"){
          filtroGeral = new Filtro( FiltroConst.MONITOR_OPERACOES_USUARIO_ESPECIALIDADE, departamento.id );
        }
        filtros.push(filtroGeral);
      }

      try {
        let res = await this._monitorOperacaoAtendimentoService.listar(filtros, "MOP");
        this.fazendoChamada = false;
        if(AmfUtil.validarResponse(res)){
          this.resultListTecnico(res.data.body);
        }
      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  private async resultListTecnico(res: any){
    let resultado = new Array(res);
    let atendimentos = resultado[0][0];

    if(atendimentos.length == 0){
      this._gdAtendimentos = new Array();
    }else{
      this._gdAtendimentos = atendimentos;

      for (let i = 0; i < this._gdAtendimentos.length; i++) {
        for( let j = 0; j < this._gdAgendamentos.length; j++ ) {
          if (this._gdAtendimentos[i].idTecnico == this._gdAgendamentos[j].idTecnico) {
            this._gdAtendimentos[i].agendamentosTecnico = this._gdAgendamentos[j].agendamentosTecnico;
          }						
        }
      }

      let qtdeOnline = 0;
      let qtdeOffline = 0;
      let qtdeOSAb = 0;
      let qtdeOSDia = 0;
      for (let i = 0; i < this._gdAtendimentos.length; i++) {
        qtdeOSAb += Number(this._gdAtendimentos[i].qtdeOSAb);
        qtdeOSDia += Number(this._gdAtendimentos[i].qtdeOSDia);
        if (this._gdAtendimentos[i].departamentoTecnico == "Offline"){
          qtdeOffline++;
        }else {
          qtdeOnline++;
        }
      }
      // totalQuantidade.text = "On:" + qtdeOnline + " | Off: " + qtdeOffline;
      // totalOSAb.text = qtdeOSAb.toString();
      // totalOSDia.text = qtdeOSDia.toString();
    }
    this.fazendoChamada = false;
  }

  private apresentarHorario( dataHorario: String ): void {
    // horaAtual = dataHorario.substr( 11, 8 );
    // this.title = "                                      Monitor de Operações Suporte Técnico " + "(" + horaAtual + ")";
    // dataHoraAtual = dataHorario;
  }

  onClickAgendamento(agendamento: any){

  }

  formatarLabel(texto: String){
    return texto.slice(0,8)
  }

  formatCod(texto: String){
    return ("000" + texto).slice(-3)
  }

  private calculaQtdadeDias(dataHora: string) {
    let dataConvert = new Date(dataHora);
    let dataNow = new Date();
    let dias = dataNow.getDay() - dataConvert.getDay();
    const meses = dataNow.getMonth() - dataConvert.getMonth();
    if (meses > 0) {
      dias = dias + (dataConvert.getDate() * meses);
    }
    const horas = ((dataNow.getHours() * 60) + dataNow.getMinutes()) - ((dataConvert.getHours() * 60) + dataConvert.getMinutes())
    let retorno = "";
    if (dias > 0) {
      retorno += dias + "d ";
    }
    let horaConvertida = new Date();
    horaConvertida.setMinutes(horas);
    retorno += horaConvertida.getHours() + "h" + horaConvertida.getMinutes() + "m";
    return retorno;
  }

  calculaQtdeDiasInverso(atendimento: any){
    if(atendimento.tipoAtendimento != TipoAtendimento.VALOR_RETORNOPROGRAMADO){
      let dataRetornoProramadoFormat = atendimento.dataInicial.split(/[\/\s]/gm);
      let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
      return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
    }else{
      if(atendimento.dataRetornoProgramado == "" || atendimento.dataRetornoProgramado == null){
        let dataRetornoProramadoFormat = atendimento.primeiraDataInicial.split(/[\/\s]/gm);
        let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
        return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
      }else{
        if(atendimento.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO && this.dateCompare(atendimento.dataRetornoProgramado) > 0){
          let dataRetornoProramadoFormat = atendimento.dataRetornoProgramado.split(/[\/\s]/gm);
          let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
          return FunctionsUtil.calculaQtdeDiasInverso(dataFormatada, new Date())
        }else{
          let dataRetornoProramadoFormat = atendimento.dataRetornoProgramado.split(/[\/\s]/gm);
          let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
          return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
        }
      }
    }
  }

  calculaQtdeDias(atendimento: any){
    let dataRetornoProramadoFormat = atendimento.primeiraDataInicial.split(/[\/\s]/gm);
    let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
    return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
  }

  alterarAtendimento(codord: number, idTecnico: number, tipoAtendimento: string){
    if( idTecnico == this.usuario.fkIdVendedor ) {
      //É do usuário logado
      if(this.ordemServicoAlterar ) {
        //Tem Permissão para alterar
        if( tipoAtendimento == TipoAtendimento.VALOR_RETORNO || tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO ) {
          this.editarAtendimento(codord)
        } else {
          this.editarOrdemServico(codord);
        }
      }
    }else if( this.ordemServicoAlterarOutros ) {
      //Não é do usuário logado e tem Permissão para alterar de outro
      if( tipoAtendimento == TipoAtendimento.VALOR_RETORNO || tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO ) {
        this.editarAtendimento(codord)
      } else {
        this.editarOrdemServico(codord);
      }
    }
  } 

  cmbDepartamento_change(){
    this.listaAgendamentoTecnico();
    this.reiniciarAtualizacaoMonitor();
  }

  private async editarAtendimento(codord: number){
    this.modalAtendimentoOS.alterarTipoAtendimento(codord);
    this.modalAtendimentoOS.open(() => this.listaAgendamentoTecnico());
  }

  async editarOrdemServico( codigoOS: number ) {
    this._homeComponent.openOrdemServico(codigoOS, true, false)

  }

  dateCompare(dataRetornoProgramado: string){
    let dataFormatada = new Date("");
    if(dataRetornoProgramado != null && dataRetornoProgramado != ""){
      let dataRetornoProramadoFormat = dataRetornoProgramado.split(/[\/\s]/gm);
      dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
    }
    return ObjetoUtil.dateCompare(new Date(), dataFormatada)
  }

  closed(){
    this.visible = false
  }

}


