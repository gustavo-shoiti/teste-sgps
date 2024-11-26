import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { TipoAtendimento } from 'src/app/const/tipo-atendimento';
import { UsuarioAcaoConst } from 'src/app/const/usuario-acao-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Cliente } from 'src/app/model/sgps/cliente';
import { Protec } from 'src/app/model/sgps/protec';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { AtividadeGeral } from 'src/app/model/web/atividade-geral';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { TicketHistorico } from 'src/app/model/web/ticket-historico';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';
import { ProtecService } from 'src/app/service/sgps/protec.service';
import { TabVenService } from 'src/app/service/sgps/tabven.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { RedirectRelatorio } from 'src/app/service/util/redirect-relatorio';
import { AgendamentoGeralSuporteService } from 'src/app/service/web/agendamento-geral-suporte.service';
import { AtividadeGeralService } from 'src/app/service/web/atividade-geral.service';
import { ClienteService } from 'src/app/service/web/cliente.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { TicketHistoricoService } from 'src/app/service/web/ticket-historico.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioAcaoStorageService } from 'src/app/storage/web/usuario-acao-storage.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { FunctionsUtil } from 'src/app/util/functions-util';

@Component({
  selector: 'app-modal-atendimento-ordem-servico',
  templateUrl: './modal-atendimento-ordem-servico.component.html',
  styleUrls: ['./modal-atendimento-ordem-servico.component.scss']
})
export class ModalAtendimentoOrdemServicoComponent {
  formularioAtendimento!: FormGroup;

  retornoProgramado = false;
  loadSave = false;

  atendimento: string = "";
  historioAtendimento: string = "";
  horaFimAtualServidor: string = "";
  txtContato: string = "";
  cmbTecnicos: string = "";

  ordemServico = new OrdemServico();
  ticketHistorico= new TicketHistorico();
  dataAtual = new Date();

  cliente = new Cliente();
  usuario = new Usuario();
  usuarioAcao: UsuarioAcao[];
  agendamentoGeral = new AgendamentoGeral();

  _cmbTecnico = new Array();

  historicoTecnico: number = 0;

  callback!: Function;

  @ViewChild('modalAtendimentoOS') modalAtendimentoOS!: ModalBasicComponent;

  constructor(private _ordemServicoService: OrdemServicoService,
    private _notificacaoService: NotificationService,
    private _ticketHistoricoService: TicketHistoricoService,
    private _clienteService: ClienteService,
    private _atividadeGeralService: AtividadeGeralService,
    private _alertService: AlertService,
    private _usuarioStorage: UsuarioStorageService,
    private _usuarioAcaoStorageService: UsuarioAcaoStorageService,
    private _agendamentoGeralSuporteService: AgendamentoGeralSuporteService,
    private _protecService: ProtecService,
    private _tabvenAservice: TabVenService,
    private _utilitarioService: UtilitarioService) {
    this.usuario = Object.assign(new Usuario(), this._usuarioStorage.get());
    this.usuarioAcao = Object.assign(new Array(), this._usuarioAcaoStorageService.get());
    this.carregarFormulario();

  }

  open(callback: Function) {
    this.callback = callback;
    this.carregarFormulario();
    this.modalAtendimentoOS.show();
  }

  carregarFormulario() {
    this.formularioAtendimento = new FormGroup({
      txtOS: new FormControl('', Validators.required),
      rdGroupTiposAtendimento: new FormControl('', Validators.required),
      dtDataRetorno: new FormControl('', Validators.required),
      txtHorarioRetorno: new FormControl('', Validators.required),
      txtObservacao: new FormControl('', Validators.required),
      cmbTecnico: new FormControl('', Validators.required)
    });

    this.ordemServico = new OrdemServico();
    this.ticketHistorico = new TicketHistorico();

  }

  changeAtendimento(event: string) {
    this.retornoProgramado = event == "retornoProgramado" ? true : false;
    if( ( this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value != "" && this.ticketHistorico != null && this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value != this.ticketHistorico.tipoAtendimento ) ||
        ( this.formularioAtendimento.controls['cmbTecnico'].value != "" && this.formularioAtendimento.controls['cmbTecnico'].value != this.ticketHistorico.fkIdVendedor)) {
          this.ticketHistorico.tipoAtendimento = this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value;
    }
  }


  async alterarTipoAtendimento(codord: number | string) {
    this.modalAtendimentoOS.show();
    await this.carregarFormulario();
    this.formularioAtendimento.controls['txtOS'].setValue(codord);
    await this.localizarOrdemServico(Number(codord));
  }

  private async localizarOrdemServico(codord: number) {
    try {
      let res = await this._ordemServicoService.localizar(codord);
      if (AmfUtil.validarResponse(res)) {
        this.ordemServico = Object.assign(new OrdemServico(), res.data.body);
        this.txtContato = this.ordemServico.suptec.contato;
        await this.listarTicketHistorico();
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarTicketHistorico() {
    try {
      let res = await this._ticketHistoricoService.listar(new Array(new Filtro(FiltroConst.TICKET_HISTORICO_CODIGO_ORDEM_SERVICO, this.ordemServico.id.toString())));
      if (AmfUtil.validarResponse(res)) {
        let historico = Object.assign(new Array(), res.data.body);
        let ultimoHistorico: TicketHistorico;

        if (this.ordemServico.suptec.outroProc != 'S') {
          this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "O.S. já finalizada!");
          return;
        } else {
          if (historico == null || historico.length == 0) {
            ultimoHistorico = new TicketHistorico();
            ultimoHistorico.fkIdCodord = this.ordemServico.id;
            ultimoHistorico.fkIdVendedor = this.ordemServico.codigoTecnico;
            ultimoHistorico.fkIdCliente = this.ordemServico.cliente.cadcli.codcli10;
            ultimoHistorico.tipoAtendimento = "";
          } else {
            ultimoHistorico = Object.assign(new TicketHistorico(), historico[historico.length - 1]);
          }
          await this.carrregarOS(ultimoHistorico);
        }
      } else {
        this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Registro não encontrado!");
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async carrregarOS(ultimoHistorico: TicketHistorico) {
    this.ticketHistorico = ultimoHistorico;
    await this.listarCliente();
    await this.listaTecnicos();
    await this.dataAtualServidor();
    await this.horaAtualServidor();

    this.formularioAtendimento.controls['rdGroupTiposAtendimento'].setValue(this.ticketHistorico.tipoAtendimento);
    this.historioAtendimento = this.ticketHistorico.tipoAtendimento;
    this.changeAtendimento(this.ticketHistorico.tipoAtendimento);

    if (this.ticketHistorico.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
      this.formularioAtendimento.controls['dtDataRetorno'].setValue(DateField.dateFormat("YYYY-MM-DD", this.ticketHistorico.dataRetornoProgramado));
      this.formularioAtendimento.controls['txtHorarioRetorno'].setValue(this.ticketHistorico.horaRetornoProgramado);
      this.formularioAtendimento.controls['txtObservacao'].setValue(this.ticketHistorico.observacao);
    }
  }

  private async listarCliente() {
    try {
      let res = await this._clienteService.localizar(this.ticketHistorico.fkIdCliente);
      if (AmfUtil.validarResponse(res)) {
        this.cliente = Object.assign(new Cliente(), res.data.body)
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  async salvar() {
    this.loadSave = true
    let dataAtual: String;
    dataAtual = DateField.dateToString(new Date(), "YYYYMMDD");

    if (this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value == TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
      if ((this.formularioAtendimento.controls['dtDataRetorno'].value == null || this.formularioAtendimento.controls['dtDataRetorno'].value == "")) {
        this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Existem campos inválidos!");
        this.loadSave = false
        return;
      } else if ((this.formularioAtendimento.controls['txtHorarioRetorno'].value == null || this.formularioAtendimento.controls['txtHorarioRetorno'].value == "")) {
        this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Existem campos inválidos!");
        this.loadSave = false
        return;
      } else if (dataAtual > this.formularioAtendimento.controls['dtDataRetorno'].value.toString().replace(/-/g, "")) {
        this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Data de retorno deve ser maior que a data atual");
        this.loadSave = false
        return;
      } else if (
        dataAtual === this.formularioAtendimento.controls['dtDataRetorno'].value.toString().replace(/-/g, "") &&
        this.horaFimAtualServidor >= this.formularioAtendimento.controls['txtHorarioRetorno'].value.toString()
      ) {
        this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Digite um horário de retorno posterior ao atual.");
        this.loadSave = false
        return;
      }
    }

    try {
      let res = await this._atividadeGeralService.localizarAgendamentoPorNotificacao(this.formularioAtendimento.controls['cmbTecnico'].value)
      if (AmfUtil.validarResponse(res)) {
        let result = Object.assign(new AtividadeGeral(), res.data.body)
        if (this.formularioAtendimento.controls['cmbTecnico'].value != this.ordemServico.nomeTecnico) {
          this._alertService.questionYesNo(NotificationConst.TITLE_ATENCAO, "O usuário " + this.formularioAtendimento.controls['cmbTecnico'].value + " está com agendamento " + result.descTipoAgendamento + ". Deseja transferir/abrir O.S ?", () => {
            this.confirmarSalvar();
          }, () => {
            this.loadSave = false
            return;
          });
        }
      } else {
        this.confirmarSalvar();
      }
    } catch (error: any) {
      console.error(error);
      this.loadSave = false
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async confirmarSalvar() {
    this.ticketHistorico.solicitaLigacao = false;

    if (this.formularioAtendimento.controls['cmbTecnico'].value == "") {
      this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Técnico não existe! Verifique o Técnico do usuário em Cadastro > Usuários > Usuários");
    }

    this.ticketHistorico.fkIdUsuario = this.usuario.id;
    this.ticketHistorico.fkIdVendedor = this.formularioAtendimento.controls['cmbTecnico'].value;

    if (!FunctionsUtil.verificarAcaoUsuarioComplemento(this.ordemServico.codigoTecnico, UsuarioAcaoConst.USUARIO_FINALIZAR_TRANSFERIR_OS, this.usuario, this.usuarioAcao)) {
      this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Sem permissão de Transferir O.S para usuario");
      this.loadSave = false
      return;
    }

    if (this.formularioAtendimento.controls['txtOS'].value == "") {
      this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Código da Ordem de Serviço é campo Obrigatório.");
      this.loadSave = false
      return;
    }

    if (this.ticketHistorico.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO && (this.formularioAtendimento.controls['dtDataRetorno'].value == "" || this.formularioAtendimento.controls['txtHorarioRetorno'].value == "")) {
      this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Data e hora é um campo obrigatorio");
    }

    if (!FunctionsUtil.verificarAcaoUsuarioComplemento(this.formularioAtendimento.controls['cmbTecnico'].value, UsuarioAcaoConst.USUARIO_PASSAR_OS, this.usuario, this.usuarioAcao)) {
      this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Sem permissão de transferir O.S para usuario");
    }


    if (this.historicoTecnico != this.formularioAtendimento.controls['cmbTecnico'].value) { // tecnico foi alterado?
      if (this.historioAtendimento != this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value) { // tipo atendimento foi alterado?
        if (this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value != TipoAtendimento.VALOR_RETORNO
          && this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value != TipoAtendimento.VALOR_RETORNOPROGRAMADO
          && this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value != TipoAtendimento.VALOR_FINALIZADO) // tipo atendimento foi alterado para ser fechado?
        {
          if (this.historioAtendimento == TipoAtendimento.VALOR_RETORNO
            || this.historioAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO
            || this.historioAtendimento == TipoAtendimento.VALOR_FINALIZADO) //agendamento estava fechado?
          {
            await this.agendarTecnico(this.ordemServico.id, this.formularioAtendimento.controls['cmbTecnico'].value); // abrir novo agendamento
          } else {
            await this.abrirAgendamentoNovo(this.formularioAtendimento.controls['cmbTecnico'].value); // fechar agendamento atual e abrir um novo
          }
        } else {
          await this.buscaAgendamentoOS();
        }
      } else {
        this.abrirAgendamentoNovo(this.formularioAtendimento.controls['cmbTecnico'].value);
      }
    } else {
      if (this.historioAtendimento != this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value) {
        if (this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value == TipoAtendimento.VALOR_RETORNO
          || this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value == TipoAtendimento.VALOR_RETORNOPROGRAMADO
          || this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value == TipoAtendimento.VALOR_FINALIZADO) {
          await this.buscaAgendamentoOS();
        } else {
          if (this.historioAtendimento == TipoAtendimento.VALOR_RETORNO
            || this.historioAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO
            || this.historioAtendimento == TipoAtendimento.VALOR_FINALIZADO) {
            await this.agendarTecnico(this.ordemServico.id, this.formularioAtendimento.controls['cmbTecnico'].value);
          } else {
            await this.editarAgendamento();
          }
        }
      }
    }

    if (this.ticketHistorico.tipoAtendimento != null) {
      if (this.ticketHistorico.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
        this.ticketHistorico.dataRetornoProgramado = this.formularioAtendimento.controls['dtDataRetorno'].value;
        this.ticketHistorico.horaRetornoProgramado = this.formularioAtendimento.controls['txtHorarioRetorno'].value;
        this.ticketHistorico.observacao = this.formularioAtendimento.controls['txtObservacao'].value;
      } else {
        this.ticketHistorico.dataRetornoProgramado = "";
        this.ticketHistorico.horaRetornoProgramado = "";
        this.ticketHistorico.observacao = "";
      }

      try {
        await this._ticketHistoricoService.salvar(this.ticketHistorico, "S");
        this.loadSave = false;
        this.closed()

        if(this.callback)
          this.callback(true);

      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    } else {
      var protec: Protec = new Protec();
      protec.sr_recno = this.ordemServico.protec.sr_recno;
      protec.codsit = this.ordemServico.suptec.codsitant;
      protec.codord = this.ticketHistorico.fkIdCodord;
      protec.tecnico = this.ticketHistorico.fkIdVendedor;
      protec.codcat = this.ordemServico.suptec.codcat;

      try {
        await this._protecService.salvar(protec)
        this.closed()

         if(this.callback)
          this.callback(true);

      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  private async agendarTecnico(codOrd: number, idtecnico: number) {
    this.agendamentoGeral.ticket = codOrd;
    this.agendamentoGeral.tipo = "R";
    this.agendamentoGeral.descricao = this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value;
    this.agendamentoGeral.fkCodcliCadcli = this.cliente.cadcli.codcli10;
    this.agendamentoGeral.fkIdTecnico = idtecnico;
    this.agendamentoGeral.agendadoPor = this.usuario.tabven.nome;
    this.agendamentoGeral.id = !this.agendamentoGeral.id ? 0 : this.agendamentoGeral.id;
    this.agendamentoGeral.sprint = !this.agendamentoGeral.sprint ? 0 : this.agendamentoGeral.sprint;


    if (RedirectRelatorio.getEmpresa() == "rjk") {
      this.agendamentoGeral.fkIdWebAtividadeGeral = 22;
    } else {
      this.agendamentoGeral.fkIdWebAtividadeGeral = 56;
    }

    try {
      let res = await this._agendamentoGeralSuporteService.agendarTecnico(this.agendamentoGeral, this.agendamentoGeral.fkIdWebAtividadeGeral);
      if (AmfUtil.validarResponse(res)) {
        this._notificacaoService.success(NotificationConst.TITLE_SUCCESS, "Agendamento gravado");
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async abrirAgendamentoNovo(idTecnico: any) {
    try {
      let res = await this._agendamentoGeralSuporteService.abrirAgendamentoNovo(this.ordemServico.id, this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value, idTecnico)
      if (AmfUtil.validarResponse(res)) {
        this._notificacaoService.success(NotificationConst.TITLE_SUCCESS, "Agendamento alterado para O.S " + this.ordemServico.id);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async buscaAgendamentoOS() {
    try {
      let res = await this._agendamentoGeralSuporteService.localizarAgendamento(this.ordemServico.id);
      if (res.data.body == true) {
        this._notificacaoService.success(NotificationConst.TITLE_SUCCESS, "Agendamento da O.S: " + this.ordemServico.id + " foi fechado",);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async editarAgendamento() {
    try {
      let res = await this._agendamentoGeralSuporteService.editarAgendamento(this.formularioAtendimento.controls['cmbTecnico'].value, this.ordemServico.id, this.formularioAtendimento.controls['rdGroupTiposAtendimento'].value);
      if (AmfUtil.validarResponse(res)) {
        this._notificacaoService.success(NotificationConst.TITLE_SUCCESS, "Atendimento alterado para O.S " + this.ordemServico.id,);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listaTecnicos() {
    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, "null"));

    try {
      let res = await this._tabvenAservice.listarAtivo(filtros)
      if (AmfUtil.validarResponse(res)) {
        this.formularioAtendimento.controls['cmbTecnico'].setValue("");
        this._cmbTecnico = res.data.body.map(
          (tecnico: any) => new Option(`${tecnico.codigo} - ${tecnico.nome}`, tecnico.codigo)
        );

        this.formularioAtendimento.controls['cmbTecnico'].setValue(this.ticketHistorico.fkIdVendedor);
        this.historicoTecnico = this.ticketHistorico.fkIdVendedor;

        if (this.formularioAtendimento.controls['cmbTecnico'].value == "") {
          this._alertService.message(NotificationConst.TITLE_ATENCAO, "O Técnico da Ordem de Serviço não está cadastrado no sistema SGPSWeb!\nPara alterar o Tipo de Atendimento altere o técnico ou cadastre um novo!");
        }
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async dataAtualServidor() {
    try {
      let res = await this._utilitarioService.dataAtual("YYYY-MM-DD")
      if (AmfUtil.validarResponse(res)) {
        this.dataAtual = new Date(res.data.body)
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async horaAtualServidor() {
    try {
      let res = await this._utilitarioService.horarioAtual("HH:MM");
      if (AmfUtil.validarResponse(res)) {
        this.horaFimAtualServidor = res.data.body;
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message.message);
    }
  }

  closed(){
    this.formularioAtendimento.reset();
    this.cliente = new Cliente();
    this.modalAtendimentoOS.hide();
  }
}
