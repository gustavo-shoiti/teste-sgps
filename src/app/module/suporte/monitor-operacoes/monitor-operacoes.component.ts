import { Component, OnInit, ViewChild } from '@angular/core';
import { Usuario } from 'src/app/model/web/usuario';
import { Departamento } from 'src/app/model/web/departamento';
import { DepartamentoService } from 'src/app/service/web/departamento.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationService } from 'src/app/service/shared/notification.service';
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
import { EspecialidadeTecnicoService } from 'src/app/service/web/especialidade-tecnico.service';
import { MonitorOperacaoAtendimentoService } from 'src/app/service/web/monitor-operacao-atendimento.service';
import { MonitorOperacaoAgendamentoService } from 'src/app/service/web/monitor-operacao-agendamento.service';
import { ModalAtendimentoOrdemServicoComponent } from './modal-atendimento-ordem-servico/modal-atendimento-ordem-servico.component';
import { HomeComponent } from 'src/app/component/home/home.component';
import { OpcoesMonitorComponent } from './opcoes-monitor/opcoes-monitor.component';
import { TicketHistorico } from 'src/app/model/web/ticket-historico';
import { TelaSenhaSuporteComponent } from '../../ordem-servico/ordem-servico/tela-senha-suporte/tela-senha-suporte.component';
import { map, share, Subscription, timer } from 'rxjs';
import { AgendarTecnicoComponent } from '../agendamento/agendar-tecnico/agendar-tecnico.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-monitor-operacoes',
  templateUrl: './monitor-operacoes.component.html',
  styleUrls: ['./monitor-operacoes.component.scss']
})

export class MonitorOperacoesComponent implements OnInit {
  @ViewChild('modalAtendimentoOS') modalAtendimentoOS!: ModalAtendimentoOrdemServicoComponent;
  @ViewChild('opcoes') opcoes !: OpcoesMonitorComponent;
  @ViewChild('modalSenhaSuporte') modalSenhaSuporte!: TelaSenhaSuporteComponent;
  @ViewChild('senhaSuporte') senhaSuporte!: TelaSenhaSuporteComponent;
  @ViewChild('agendamentoTecnico') agendamentoTecnico !: AgendarTecnicoComponent;


  usuario: Usuario;

  _especialidade = new Array();
  _departamentos = new Array();
  _gdAtendimentos = new Array();
  _gdAgendamentos = new Array();

  parametro: Parametro[];

  atendimentosVisiveis: boolean = false;
  fazendoChamada: boolean = false;
  monitorOperacaoListarOutros: boolean = false;
  ordemServicoAlterar: boolean = false;
  ordemServicoAlterarOutros: boolean = false;
  consideraMonitorOperacoes: boolean = false;
  visible: boolean = false;
  atualizaMonitor: boolean = false;
  ckAtualizaMonitor: boolean = false;
  btnDisableAtualizarMonitor: boolean = false;

  tempoRestante: number = 0;

  intervalo: any;
  cmbDepartamentos: any = "";
  title = "Monitor de Operações Suporte Técnico";

  time = new Date();
  rxTime = "";
  intervalId: any;
  subscription!: Subscription;

  idAgendamentoAtendimento: any
  idAgendamentoPlantao: any

  constructor(private _especialidadeTecnicoService: EspecialidadeTecnicoService,
    private _departamentoService: DepartamentoService,
    private _monitorOperacaoAtendimentoService: MonitorOperacaoAtendimentoService,
    private _usuarioStorage: UsuarioStorageService,
    private _notificacaoService: NotificationService,
    private _parametroStorageService: ParametroStorageService,
    private _monitorOperacoesAgendamentoServicer: MonitorOperacaoAgendamentoService,
    private _homeComponent: HomeComponent,
    private _cardManagerService: CardmanagerService) {
    this.usuario = this._usuarioStorage.get();
    this.parametro = this._parametroStorageService.get();

  }

  ngOnInit() {
    this.subscription = timer(0, 1000)
      .pipe(
        map(() => new Date()),
        share()
      )
      .subscribe(time => {
        this.rxTime = time.toLocaleString("pt-BR", { hour12: false, timeZone: "America/Sao_Paulo" });
      });
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  open() {
    this.visible = true;
    this.parametros();
    this.listarEspecialidade();
    this.mostrarAtendimentos();
    this.listaAgendamentoTecnico();
  }

  private parametros() {
    this.monitorOperacaoListarOutros = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'MonitorDeOperacoes', 'listarOutros');
    this.ordemServicoAlterar = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'OrdemDeServico', 'alterar');
    this.ordemServicoAlterarOutros = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'OrdemDeServico', 'alterarOutros');
    this.idAgendamentoAtendimento = this.parametro.find((param: Parametro) => param.nomeParametro == 'idAgendamentoAtendimento')?.valorParametro;
    this.idAgendamentoPlantao = this.parametro.find((param: Parametro) => param.nomeParametro == 'idAgendamentoPlantao')?.valorParametro
  }

  private async listarEspecialidade() {
    try {
      let res = await this._especialidadeTecnicoService.listar([]);

      if (AmfUtil.validarResponse(res)) {
        this._especialidade = Object.assign(new Array(), res.data.body);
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
        let todos = {
          tipo: "",
          id: 0,
          nome: "Todos"
        };

        departamentos.push(todos);
        this.cmbDepartamentos = todos;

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

  private pararAtualizacaoMonitor() {
    clearInterval(this.intervalo);
  }

  private iniciarAtualizacaoMonitor() {
    let parametro: Parametro = this.parametro.find((parametro: Parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_MONITOR_OPERACAO) || new Parametro();

    let intervaloAtualizaMonitor: string = parametro.valorParametro;

    if (Number(intervaloAtualizaMonitor) < 30) {
      intervaloAtualizaMonitor = "30";
    }

    intervaloAtualizaMonitor += "000";

    this.atualizarMonitorComTempoDaTelaAtualizar(Number(intervaloAtualizaMonitor));

    if (this.ckAtualizaMonitor) {
      this.atualizaMonitor = false;
      this._notificacaoService.success("Sucesso", "Monitor Atualizado");
    }
    else {
      this.atualizaMonitor = true;
      this.pararAtualizacaoMonitor();
    }
  }

  private atualizarMonitorComTempoDaTelaAtualizar(milisegundos: number) {
    if (!this.fazendoChamada) {
      this.fazendoChamada = true;
      this.intervalo = setInterval(() => {
        this.listaAgendamentoTecnico();
      }, milisegundos);
    }
  }

  onClickAtualizarMonitor() {
    if (this.usuario.fkIdWebFuncao == 16) {
      this.atualizarMonitorComTempoDaTelaAtualizar(0);
      this._notificacaoService.success("Sucesso", "Monitor Atualizado");
      this.listaAgendamentoTecnico();
      this.atualizaMonitor = true;
      return;
    }

    this.btnDisableAtualizarMonitor =  true;
    this.tempoRestante = 30;
    this._notificacaoService.success("Sucesso", "Monitor Atualizado");
    this.listaAgendamentoTecnico()

    let interval = setInterval(() => {
      this.tempoRestante --
      if(this.tempoRestante == 0){
        clearInterval(interval)
        this.btnDisableAtualizarMonitor =  false
      }
    }, 1000)
  }

  async listaAgendamentoTecnico() {
    if (this.atendimentosVisiveis) {
      let filtros = new Array();
      let filtroGeral = new Filtro;

      if (!this.monitorOperacaoListarOutros) {
        filtroGeral = new Filtro(FiltroConst.MONITOR_OPERACOES_USUARIO_LOGADO, this.usuario.id.toString());
        filtros.push(filtroGeral);
      }

      if (this.cmbDepartamentos && this.cmbDepartamentos.id > 0) {
        if (this.cmbDepartamentos.tipo == "D") {
          filtroGeral = new Filtro(FiltroConst.MONITOR_OPERACOES_ID_DEPARTAMENTO, this.cmbDepartamentos.id);
        } else if (this.cmbDepartamentos.tipo == "E") {
          filtroGeral = new Filtro(FiltroConst.MONITOR_OPERACOES_USUARIO_ESPECIALIDADE, this.cmbDepartamentos.id);
        }
        filtros.push(filtroGeral);
      }

      try {
        let res = await this._monitorOperacoesAgendamentoServicer.listar(filtros);
        this.fazendoChamada = true;
        if (AmfUtil.validarResponse(res)) {
          this._gdAgendamentos = [...res.data.body];
        }
        this.listaTecnicoOS();
      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }

    }
  }

  private async listaTecnicoOS() {
    if (this.atendimentosVisiveis) {
      let filtros = new Array<Filtro>();
      let filtroGeral = new Filtro;

      if (!this.monitorOperacaoListarOutros) {
        filtroGeral = new Filtro(FiltroConst.MONITOR_OPERACOES_USUARIO_LOGADO, String(this.usuario.id));
        filtros.push(filtroGeral)
      }

      if (this.cmbDepartamentos && this.cmbDepartamentos.tipo != "") {
        if (this.cmbDepartamentos.tipo == "D") {
          filtroGeral = new Filtro(FiltroConst.MONITOR_OPERACOES_ID_DEPARTAMENTO, this.cmbDepartamentos.id);
        } else if (this.cmbDepartamentos.tipo == "E") {
          filtroGeral = new Filtro(FiltroConst.MONITOR_OPERACOES_USUARIO_ESPECIALIDADE, this.cmbDepartamentos.id);
        }
        filtros.push(filtroGeral);
      }

      try {
        let res = await this._monitorOperacaoAtendimentoService.listar(filtros, "MOP");
        this.fazendoChamada = false;
        if (AmfUtil.validarResponse(res)) {
          this.resultListTecnico(res.data.body);
        }
      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  private async resultListTecnico(res: any) {
    let resultado = new Array(res);
    let atendimentos = resultado[0][0];

    if (atendimentos.length == 0) {
      this._gdAtendimentos = new Array();
    } else {
      this._gdAtendimentos = atendimentos;

      for (let i = 0; i < this._gdAtendimentos.length; i++) {
        for (let j = 0; j < this._gdAgendamentos.length; j++) {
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
        if (this._gdAtendimentos[i].departamentoTecnico == "Offline") {
          qtdeOffline++;
        } else {
          qtdeOnline++;
        }
      }
    }
    this.fazendoChamada = false;
  }

  formatarLabel(texto: String) {
    return texto.slice(0, 8)
  }

  formatCod(texto: String) {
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

  calculaQtdeDiasInverso(atendimento: any) {
    if (atendimento.tipoAtendimento != TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
      let dataRetornoProramadoFormat = atendimento.dataInicial.split(/[\/\s]/gm);
      let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
      return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
    } else {
      if (atendimento.dataRetornoProgramado == "" || atendimento.dataRetornoProgramado == null) {
        let dataRetornoProramadoFormat = atendimento.primeiraDataInicial.split(/[\/\s]/gm);
        let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
        return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
      } else {
        if (atendimento.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO && this.dateCompare(atendimento.dataRetornoProgramado) > 0) {
          let dataRetornoProramadoFormat = atendimento.dataRetornoProgramado.split(/[\/\s]/gm);
          let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
          return FunctionsUtil.calculaQtdeDiasInverso(dataFormatada, new Date())
        } else {
          let dataRetornoProramadoFormat = atendimento.dataRetornoProgramado.split(/[\/\s]/gm);
          let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
          return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
        }
      }
    }
  }

  calculaQtdeDias(atendimento: any) {
    let dataRetornoProramadoFormat = atendimento.primeiraDataInicial.split(/[\/\s]/gm);
    let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
    return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
  }

  alterarAtendimento(codord: number, idTecnico: number, tipoAtendimento: string) {
    if (idTecnico == this.usuario.fkIdVendedor) {
      //É do usuário logado
      if (this.ordemServicoAlterar) {
        //Tem Permissão para alterar
        if (tipoAtendimento == TipoAtendimento.VALOR_RETORNO || tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
          this.editarAtendimento(codord)
        } else {
          this.editarOrdemServico(codord);
        }
      }
    } else if (this.ordemServicoAlterarOutros) {
      //Não é do usuário logado e tem Permissão para alterar de outro
      if (tipoAtendimento == TipoAtendimento.VALOR_RETORNO || tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
        this.editarAtendimento(codord)
      } else {
        this.editarOrdemServico(codord);
      }
    }
  }

  cmbDepartamento_change() {
    this.listaAgendamentoTecnico();
    this.reiniciarAtualizacaoMonitor();
  }

  private async editarAtendimento(codord: number) {
    this.modalAtendimentoOS.alterarTipoAtendimento(codord);
    this.modalAtendimentoOS.open(() => this.listaAgendamentoTecnico());
  }

  async editarOrdemServico(codigoOS: number) {
    this._homeComponent.openOrdemServico(codigoOS, true, false)
  }

  dateCompare(dataRetornoProgramado: string) {
    let dataFormatada = new Date("");
    if (dataRetornoProgramado != null && dataRetornoProgramado != "") {
      let dataRetornoProramadoFormat = dataRetornoProgramado.split(/[\/\s]/gm);
      dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
    }
    return ObjetoUtil.dateCompare(new Date(), dataFormatada)
  }

  atualizarMonitor_change() {
    if (this.ckAtualizaMonitor) {
      this.atualizaMonitor = false;
      this.iniciarAtualizacaoMonitor();
      return;
    }
    this.atualizaMonitor = true;
    this.pararAtualizacaoMonitor();
  }

  onRightClick(eventButton: MouseEvent, atendimento: TicketHistorico) {
    eventButton.preventDefault()
    this.opcoes.left = eventButton.pageX;
    this.opcoes.top = eventButton.pageY;
    this.opcoes.agendamento = true;
    this.opcoes.ticketHistorico = atendimento;
    this.opcoes.ordemServicoAlterar = this.ordemServicoAlterar;
    this.opcoes.ordemServicoAlterarOutros = this.ordemServicoAlterarOutros;
    this.opcoes.show();
  }

  onRightClickTecnico(eventButton: MouseEvent, atendimento: any) {
    eventButton.preventDefault()
    this.opcoes.left = eventButton.pageX;
    this.opcoes.top = eventButton.pageY;
    this.opcoes.agendamento = false;
    this.opcoes.ticketHistorico = atendimento;
    this.opcoes.ordemServicoAlterar = this.ordemServicoAlterar;
    this.opcoes.ordemServicoAlterarOutros = this.ordemServicoAlterarOutros;
    this.opcoes.show();
  }

  gerarSenhaSuporte() {
    this.senhaSuporte.open();
  }

  closed() {
    this.visible = false
  }

  async visualizarRegistroAgendamentoTecnico(idTecnico: number) {
    this.agendamentoTecnico.alterarRegistro(idTecnico)

  }

  novaOrdemServico(){
    this._homeComponent.novaOrdemServico.open()
    this._cardManagerService.addCard("nova-ordem-servico")
  }

  novoAgendamentoTecnico(){
    this._homeComponent.agendamentoTecnico.open()
    this._cardManagerService.addCard("agendar-tecnico")
  }

  reabrirAgendamento(){
    this.modalAtendimentoOS.open(()=>{})
  }

  validar(agendamento: any){
    if(agendamento['fkIdWebAtividadeGeral'] == this.idAgendamentoAtendimento || agendamento['fkIdWebAtividadeGeral'] == this.idAgendamentoPlantao){
      return true
    }
  }
}
