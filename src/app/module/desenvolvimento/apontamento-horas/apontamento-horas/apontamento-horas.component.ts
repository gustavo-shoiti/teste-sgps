import { NotificationService } from 'src/app/service/shared/notification.service';
import { FeriadoService } from 'src/app/service/web/feriado.service';
import { Ticket } from 'src/app/model/trac/ticket';
import { Component, HostListener, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { AtividadeGeral } from 'src/app/model/web/atividade-geral';
import { Usuario } from 'src/app/model/web/usuario';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AgendamentoGeralDesenvolvimentoService } from 'src/app/service/web/agendamento-geral-desenvolvimento.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { FunctionsUtil } from 'src/app/util/functions-util';

import { NotificationConst } from 'src/app/const/notification-const';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';
import { UsuarioAcaoStorageService } from 'src/app/storage/web/usuario-acao-storage.service';
import { UsuarioAcaoConst } from 'src/app/const/usuario-acao-const';
import { Equipe } from 'src/app/model/web/equipe';
import { TicketService } from 'src/app/service/web/ticket.service';
import { AtividadeGeralService } from 'src/app/service/web/atividade-geral.service';
import { ObjetoUtil } from 'src/app/service/util/objeto-util';
import { Projeto } from 'src/app/model/web/projeto';
import { HomeComponent } from 'src/app/component/home/home.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-apontamento-horas',
  templateUrl: './apontamento-horas.component.html',
  styleUrls: ['./apontamento-horas.component.scss'],
})
export class ApontamentoHorasComponent implements OnInit {
  styleProgress!: { color: string; backgroundColor: string; width: string };

  formulario!: FormGroup;

  exibeComponenteEquipeQualidade: boolean = false;
  alterando: boolean = false;
  apenasVisualizar: boolean = false;
  visualizarIcones: boolean = false;
  equipeSemProjeto: boolean = false;
  algumaEquipeSemProjeto: boolean = false;
  selectTicket: boolean = false;
  visible: boolean = false;

  _cmbUsuarios = new Array();
  tecnicos = new Array();
  arrayApontamentosHoje = new Array();
  gdApontamentosDia = new Array();
  _cmbProjeto = new Array();
  cmbProjeto = new Array();
  cmbAtividadeApontamentoOptions = new Array();
  cmbAtividadeApontamento = new Array();
  ticketSelectOptions = new Array();
  _arrayApontamentosHoje = new Array();

  apontamentoDesenvolvimento = new AgendamentoGeral();
  ultimoApontamento: AgendamentoGeral = new AgendamentoGeral();
  ultimoApontamentoGeral: AgendamentoGeral = new AgendamentoGeral();

  idUsuario: string = '';
  horaAtualServidor: string = '';
  lblTotalHorasApontadas: string = '';

  doisDiasAtras: Date = new Date();
  dataAtual: Date = new Date();

  txtCodigoApontamentoDesenvolvimento = 0;

  _usuario: Usuario = new Usuario();
  usuarioSelecionado: Usuario = new Usuario();
  _usuarioAcao = new Array<UsuarioAcao>();

  apontamentoDesenvolvimentoAlterarOutros: boolean = false;
  apontamentoDesenvolvimentoExcluirOutros: boolean = false;
  alterarOutrosusuarios = false;
  excluirOutrosusuarios = false;
  cardName: string = 'novo-apontamento';

  constructor(
    private _activatedRoute: ActivatedRoute,
    private _usuarioStorage: UsuarioStorageService,
    private _agendamentoGeralDesenvolvimentoService: AgendamentoGeralDesenvolvimentoService,
    private _atividadeGeral: AtividadeGeralService,
    private _projetoService: ProjetoService,
    private _usuarioService: UsuarioService,
    private _utilitarioService: UtilitarioService,
    private _alertService: AlertService,
    private _feriadoService: FeriadoService,
    private _ticketService: TicketService,
    private _notificationService: NotificationService,
    private _usuarioAcaoStorageService: UsuarioAcaoStorageService,
    private _homeComponent: HomeComponent,
    private _cardManagerService: CardmanagerService
  ) {}

  ngOnInit() {
    this.carregarFormulario();

    this._activatedRoute.data.subscribe((res) => {
      if (res != undefined && res['apontamentoQualidade'] != undefined) {
        this.exibeComponenteEquipeQualidade = res['apontamentoQualidade'];
      }
    });
  }

  private permissoesOutros() {
    this._usuario.permissoes.forEach((usuarioPermissao) => {
      if (usuarioPermissao.permissao.rotina == 'ApontamentoDesenvolvimento') {
        if (usuarioPermissao.alterarOutros == 'S') {
          this.apontamentoDesenvolvimentoAlterarOutros = true;
        }
        if (usuarioPermissao.excluirOutros == 'S') {
          this.apontamentoDesenvolvimentoExcluirOutros = true;
        }
      }
    });

    this.alterarOutrosusuarios =
      this.apontamentoDesenvolvimentoAlterarOutros ||
      this._usuario.id == this.formulario.controls['cmbUsuario'].value;
    this.excluirOutrosusuarios =
      this.apontamentoDesenvolvimentoExcluirOutros ||
      this._usuario.id == this.formulario.controls['cmbUsuario'].value;
  }

  async open() {
    this.visible = true;
    this._usuario = this._usuarioStorage.get();
    this._usuarioAcao = Object.assign(
      new Array(),
      this._usuarioAcaoStorageService.get()
    );

    this.permissoesOutros();
    if (this.idUsuario == '') {
      this.idUsuario = this._usuario.id.toString();
    }

    await this.listarUsuarios();
    await this.dataAtualServidor();
    await this.horaFinalAtualServidor();

    this.apenasVisualizar = false;
    this.visualizarIcones = true;
  }

  private carregarFormulario() {
    this.formulario = new FormGroup({
      cmbUsuario: new FormControl('', Validators.required),
      cmbProjeto: new FormControl(''),
      cmbAtividadeApontamento: new FormControl('', Validators.required),
      dtData: new FormControl('', Validators.required),
      txtHorarioInicio: new FormControl('', Validators.required),
      txtHorarioFim: new FormControl('', Validators.required),
      cmbSprint: new FormControl(''),
      txtTicket: new FormControl(''),
      txtObservacao: new FormControl('', Validators.minLength(6)),
    });
  }

  async abrir(row: any) {
    this._usuario = this._usuarioStorage.get();
    this._usuarioAcao = Object.assign(
      new Array(),
      this._usuarioAcaoStorageService.get()
    );

    this.permissoesOutros();

    this.idUsuario = row.id;
    this.formulario.controls['dtData'].setValue(
      DateField.dateFormat('yyyy-mm-dd', row.dataInicio)
    );
    this.formulario.controls['txtHorarioInicio'].setValue(row.horaInicio);
    this.formulario.controls['txtHorarioFim'].setValue(row.horaFim);

    await this.listarUsuarios();
    await this.dataAtualServidor();

    this.horaFinalAtualServidor();

    this.apenasVisualizar = false;
    this.visualizarIcones = true;

    this.visible = true;
  }

  listTicket(select: boolean) {
    this.selectTicket = select;
    this.carregartickets();
  }

  salvarNovaDescricaoApontamento(row: any) {
    this.formulario.controls['txtObservacao'].enable();
    this.alterarRegistro(row, true);
    this.apenasVisualizar = true;
  }

  copiar(gdApontamentosDia: AgendamentoGeral) {
    let apontamento = gdApontamentosDia;
    let horaInicial = apontamento.dataInicio.split(' ')[1].split(':01')[0];
    let horaFinal = apontamento.dataFim ? apontamento.dataFim.split(' ')[1] : '';

    apontamento.id = 0;
    apontamento.fkIdTecnico = 0;
    apontamento.fkIdWebUsuario = this._usuario.id;

    let equipe =
      this._usuario.equipeSelecionada.id != 0
        ? this._usuario.equipeSelecionada.equipe
        : this._usuario.equipes[0].equipe;

    if (equipe.semProjeto) {
      apontamento.fkIdWebProjeto = 0;
    }

    this._alertService.question(
      NotificationConst.TITLE_ATENCAO,
      'Deseja copiar o apontamento de ' +
        apontamento.nomeAtividadeGeral +
        ' das ' +
        horaInicial +
        ' às ' +
        horaFinal +
        '?',
      () => this.copiarConfirmado(apontamento)
    );
  }

  private async copiarConfirmado(apontamento: AgendamentoGeral) {
    try {
      let res = await this._agendamentoGeralDesenvolvimentoService.salvar(
        apontamento
      );
      if (AmfUtil.validarResponse(res)) {
        this._notificationService.success(
          NotificationConst.TITLE_SUCCESS,
          'Apontamento copiado com sucesso!'
        );
      } else {
        this._notificationService.success(
          NotificationConst.TITLE_SUCCESS,
          'Erro ao copiar apontamento!'
        );
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  excluir(row: any) {
    this._alertService.question(
      `Atenção`,
      `Deseja excluir o apontamento de ${row.nomeAtividadeGeral} das ${row.horaInicio} às ${row.horaFim}`,
      () => this.excluirAgendamento(row)
    );
  }

  private async excluirAgendamento(row: any) {
    try {
      await this._agendamentoGeralDesenvolvimentoService.excluir(row.id);
      this._notificationService.success(
        `Sucesso`,
        `Apontamento de  ${row.nomeAtividadeGeral} excluído com sucesso!`
      );
      await this.listarApontamentosDiaUsuarioSelecionado();
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  validarHorario(horaInicio: string, horaFim: string): boolean {
    if (!horaInicio || !horaFim) return false;

    if (horaInicio.length <= 0 || horaFim.length <= 0) {
      this.formulario.controls['txtHorarioInicio'].setErrors({
        invalido: true,
      });
      return false;
    }

    const [horaI, minutosI] = horaInicio.split(':').map(Number);
    const [horaF, minutosF] = horaFim.split(':').map(Number);
    const horarioInicial = horaI * 60 + minutosI;
    const horarioFinal = horaF * 60 + minutosF;

    if (horarioInicial >= horarioFinal) {
      this.formulario.controls['txtHorarioInicio'].setErrors({
        invalido: true,
      });
      return false;
    } else {
      this.formulario.controls['txtHorarioInicio'].setErrors(null);
      return true;
    }
  }

  salvar() {
    if (
      !this.apontamentoDesenvolvimentoAlterarOutros &&
      !(this._usuario.id == this.formulario.controls['cmbUsuario'].value)
    ) {
      this._notificationService.warning(
        NotificationConst.TITLE_ATENCAO,
        'Sem permissão para Alterar Outros.'
      );
      return;
    }

    if (
      !this.apontamentoDesenvolvimentoExcluirOutros &&
      !(this._usuario.id == this.formulario.controls['cmbUsuario'].value)
    ) {
      this._notificationService.warning(
        NotificationConst.TITLE_ATENCAO,
        'Sem permissão para Excluir Outros.'
      );
      return;
    }

    if (!this.formulario.controls['cmbUsuario'].value) {
      this._notificationService.warning(
        NotificationConst.TITLE_ATENCAO,
        'Selecione um técnico.'
      );
      this.formulario.controls['cmbUsuario'].markAsTouched();
      this.formulario.controls['cmbUsuario'].setErrors({ invalido: true });
    }

    if (
      this.formulario.controls['dtData'].value &&
      this.doisDiasAtras != null &&
      new Date(this.formulario.controls['dtData'].value + ' 00:00:00') <
        this.doisDiasAtras &&
      !FunctionsUtil.verificarAcaoUsuarioComplemento(
        this._usuario.id,
        UsuarioAcaoConst.APONTAMENTO_PASSADO,
        this._usuario,
        this._usuarioAcao
      )
    ) {
      this._notificationService.warning(
        NotificationConst.TITLE_ATENCAO,
        'Não é permitido fazer apontamento de dois (ou mais) dias atrás!'
      );
      this.formulario.controls['dtData'].markAsTouched();
      this.formulario.controls['dtData'].setErrors({ invalido: true });
      return;
    }

    if (!this.formulario.controls['cmbProjeto'].value) {
      this.formulario.controls['cmbSprint'].setValue('');
    }

    if (
      this.formulario.controls['cmbAtividadeApontamento'].value == 28 &&
      !this.formulario.controls['txtObservacao'].value
    ) {
      this._notificationService.warning(
        NotificationConst.TITLE_ATENCAO,
        'Digite uma descrição de Clean Code.'
      );
      this.formulario.controls['txtObservacao'].markAsTouched();
      this.formulario.controls['txtObservacao'].setErrors({ invalido: true });
    }

    if (!this.equipeSemProjeto && !this.algumaEquipeSemProjeto) {
      if (!this.formulario.controls['cmbProjeto'].value) {
        this._notificationService.warning(
          NotificationConst.TITLE_ATENCAO,
          'Selecione um projeto!'
        );
        this.formulario.controls['cmbProjeto'].markAsTouched();
        this.formulario.controls['cmbProjeto'].setErrors({ invalido: true });
        return;
      }
      let projeto = this.cmbProjeto.find(
        (p) => p.id == this.formulario.controls['cmbProjeto'].value
      );
      const dtData = new Date(
        this.formulario.controls['dtData'].value + ' 00:00:00'
      );
      if (this._utilitarioService.getSprint(dtData, projeto) == 0) {
        this._notificationService.error(
          NotificationConst.TITLE_DEFAULT,
          'Selecione uma data que pertença ao projeto selecionado!'
        );
        this.formulario.controls['dtData'].markAsTouched();
        this.formulario.controls['dtData'].setErrors({ invalido: true });
        return;
      }
    }

    if (!this.formulario.controls['cmbAtividadeApontamento'].value) {
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        'Selecione uma atividade!'
      );
      this.formulario.controls['cmbAtividadeApontamento'].markAsTouched();
      this.formulario.controls['cmbAtividadeApontamento'].setErrors({
        invalido: true,
      });
      return;
    }

    this.dataAtual.setHours(0, 0, 0, 0);

    let cmbAtividadeApontamento = this.cmbAtividadeApontamento.find(
      (atividade) =>
        atividade.id ==
        this.formulario.controls['cmbAtividadeApontamento'].value
    );

    if (
      cmbAtividadeApontamento.ticketObrigatorio == 'S' &&
      (this.formulario.controls['txtTicket'].value == null ||
        this.formulario.controls['txtTicket'].value == '')
    ) {
      this._notificationService.warning(
        NotificationConst.TITLE_ATENCAO,
        'Número da O.S. é obrigatório para este apontamento (' +
          cmbAtividadeApontamento.nome +
          ')'
      );
      this.formulario.controls['txtTicket'].markAsTouched();
      this.formulario.controls['txtTicket'].setErrors({ invalido: true });
      return;
    }

    if (
      cmbAtividadeApontamento.descricaoObrigatorio == 'S' &&
      this.formulario.controls['txtObservacao'].value.length < 6
    ) {
      this._notificationService.warning(
        NotificationConst.TITLE_ATENCAO,
        'Descrição do Ticket é obrigatorio para este apontamento e deve possuir no mínimo 6 caracteres (' +
          cmbAtividadeApontamento.nome +
          ')'
      );
      this.formulario.controls['txtObservacao'].markAsTouched();
      this.formulario.controls['txtObservacao'].setErrors({ txtTicket: true });
      return;
    }

    this.validarApontamentoServidor();
  }

  private calculaDiferencaEmMinutos(
    horaInicio: String,
    horaFim: String
  ): number {
    if (
      horaInicio == null ||
      horaFim == null ||
      horaInicio == '' ||
      horaFim == ''
    ) {
      return 0;
    }
    let horaInicioEmMinutos: number =
      Number(horaInicio.substr(0, 2)) * 60 + Number(horaInicio.substr(3, 2));
    let horaFimEmMinutos: number =
      Number(horaFim.substr(0, 2)) * 60 + Number(horaFim.substr(3, 2));

    return horaFimEmMinutos - horaInicioEmMinutos;
  }

  private async validarApontamentoServidor() {
    let txtOs = 0;
    if (this.formulario.controls['txtTicket'].value) {
      txtOs = this.formulario.controls['txtTicket'].value;
    }

    let cmbAtividadeApontamento: AtividadeGeral =
      this.cmbAtividadeApontamento.find(
        (atividade) =>
          atividade.id ==
          this.formulario.controls['cmbAtividadeApontamento'].value
      );
    let cmbProjeto = this.cmbProjeto.find(
      (projeto) => projeto.id == this.formulario.controls['cmbProjeto'].value
    );
    let apontamento = new AgendamentoGeral();
    apontamento.fkIdTecnico = 0;
    apontamento.agendadoPor = this._usuario.tabven.nome;
    apontamento.id = Number(this.txtCodigoApontamentoDesenvolvimento);
    apontamento.fkIdWebProjeto = this.formulario.controls['cmbProjeto'].value
      ? this.formulario.controls['cmbProjeto'].value
      : 0;
    apontamento.fkIdWebUsuario = this.formulario.controls['cmbUsuario'].value;
    apontamento.atividadeGeral = cmbAtividadeApontamento;
    apontamento.nomeAtividadeGeral = cmbAtividadeApontamento.nome;
    apontamento.consideraProdutividade =
      cmbAtividadeApontamento.consideraProdutividade;
    apontamento.tipo = AgendamentoGeral.REALIZADO;
    apontamento.sprint = this.formulario.controls['cmbSprint'].value
      ? Number(this.formulario.controls['cmbSprint'].value)
      : 0;

    apontamento.ticket = txtOs;
    apontamento.descricao = this.formulario.controls['txtObservacao'].value;
    apontamento.tempo = await this.calculaDiferencaEmMinutos(
      this.formulario.controls['txtHorarioInicio'].value,
      this.formulario.controls['txtHorarioFim'].value
    );

    apontamento.dataInicio =
      (await DateField.dateToString(
        new Date(this.formulario.controls['dtData'].value + ' 00:00:00'),
        'YYYY-MM-DD'
      )) +
      ' ' +
      this.formulario.controls['txtHorarioInicio'].value +
      ':01';
    apontamento.dataFim =
      (await DateField.dateToString(
        new Date(this.formulario.controls['dtData'].value + ' 00:00:00'),
        'YYYY-MM-DD'
      )) +
      ' ' +
      this.formulario.controls['txtHorarioFim'].value;

    let consideraIndicadores =
      this._usuario.equipeSelecionada.id != 0
        ? this._usuario.equipeSelecionada.consideraIndicadores
        : this._usuario.equipes[0].consideraIndicadores;
    let equipeId =
      this._usuario.equipeSelecionada.id != 0
        ? this._usuario.equipeSelecionada.equipe
        : this._usuario.equipes[0].equipe;

    apontamento.consideraIndicadores = consideraIndicadores;

    if (equipeId != null && this._usuario.equipes[0].equipe) {
      apontamento.fkIdWebEquipe = equipeId.id;
    }

    if (this.formulario.controls['cmbProjeto'].value) {
      this._usuario.equipes.forEach((usuarioEquipe) => {
        if (usuarioEquipe.equipe.id == cmbProjeto.fkIdWebEquipe) {
          apontamento.fkIdWebEquipe = usuarioEquipe.equipe.id;
          apontamento.consideraIndicadores = usuarioEquipe.consideraIndicadores;
          return;
        }
      });
    }
    this.salvarApontamento(apontamento);
  }

  private async salvarApontamento(apontamento: AgendamentoGeral) {
    try {
      let res = await this._agendamentoGeralDesenvolvimentoService.salvar(
        apontamento
      );
      if (AmfUtil.validarResponse(res)) {
        this.apontamentoDesenvolvimento = res.data.body;
        this.listarApontamentosDiaUsuarioSelecionado();
        this.iniciarApontamento();
        this.apontamentoDesenvolvimento = new AgendamentoGeral();
        this.txtCodigoApontamentoDesenvolvimento = 0;
      }
    } catch (e) {
      this.onResultFaultSalvar(e, apontamento);
    }
  }

  private onResultFaultSalvar(result: any, apontamento: AgendamentoGeral) {
    if (result.code != 7) {
      console.error(result);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        result.message
      );
      this.txtCodigoApontamentoDesenvolvimento = 0;
      return;
    }

    let aux = apontamento.dataInicio.split(' ');
    let dia: String = aux[0].split('-')[2];
    let horaInicial: String = aux[1];
    let horaFinal: String = '';
    if (apontamento.dataFim) {
      aux = apontamento.dataFim.split(' ');
      horaFinal = aux[1];
    }

    if (apontamento.id > 0) {
      this._alertService.questionDinamic(
        NotificationConst.TITLE_ATENCAO,
        'Já existe apontamento para esse horário!\n' +
          apontamento.nomeAtividadeGeral +
          '\n' +
          dia +
          '\n' +
          horaInicial +
          ' - ' +
          horaFinal,
        'Substituir',
        'Cancelar',
        () => this.resolverApontamentoConflitanteSubstituir(apontamento),
        () => {}
      );
    } else {
      this._alertService.questionDinamic(
        NotificationConst.TITLE_ATENCAO,
        'Já existe apontamento para esse horário!\n' +
          apontamento.nomeAtividadeGeral +
          '\n' +
          dia +
          '\n' +
          horaInicial +
          ' - ' +
          horaFinal,
        'Substituir',
        'Preencher',
        () => this.resolverApontamentoConflitanteSubstituir(apontamento),
        () => this.resolverApontamentoConflitantePreencher(apontamento)
      );
    }
  }

  private async resolverApontamentoConflitanteSubstituir(
    apontamento: AgendamentoGeral
  ) {
    let _idApontamentoParaExcluir = Array();
    let horaInicial = apontamento.dataInicio.split(' ')[1];
    let horaFinal = apontamento.dataFim ? apontamento.dataFim.split(' ')[1] : '';

    let hIniNovo = FunctionsUtil.horaStringToNumber(horaInicial);
    let hFimNovo = FunctionsUtil.horaStringToNumber(horaFinal);

    this.arrayApontamentosHoje.forEach((apontamentoExistente) => {
      horaInicial = apontamentoExistente.dataInicio.split(' ')[1];
      horaFinal = apontamentoExistente.dataFim.split(' ')[1];

      let hIniExistente = FunctionsUtil.horaStringToNumber(horaInicial);
      let hFimExistente = FunctionsUtil.horaStringToNumber(horaFinal);

      if (hIniNovo >= hIniExistente && hIniNovo <= hFimExistente) {
        _idApontamentoParaExcluir.push(apontamentoExistente.id);
      } else if (hFimNovo >= hIniExistente && hFimNovo <= hFimExistente) {
        _idApontamentoParaExcluir.push(apontamentoExistente.id);
      } else if (hIniExistente >= hIniNovo && hIniExistente <= hFimNovo) {
        _idApontamentoParaExcluir.push(apontamentoExistente.id);
      }
    });

    if (_idApontamentoParaExcluir.length > 0) {
      try {
        let res =
          await this._agendamentoGeralDesenvolvimentoService.excluirLista(
            _idApontamentoParaExcluir
          );
        if (AmfUtil.validarResponse(res)) {
          this.salvarApontamento(apontamento);
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error);
      }
    } else {
      this._notificationService.warning(
        NotificationConst.TITLE_DEFAULT,
        'Nenhum apontamento foi removido!'
      );
    }
  }

  private async resolverApontamentoConflitantePreencher(
    apontamento: AgendamentoGeral
  ) {
    let listaFuturosApontamentos = new Array();
    let apontamentoAuxCalculo: AgendamentoGeral = { ...apontamento };
    let newRefApontamentoAuxCalculo: AgendamentoGeral = { ...apontamento };

    let dia = apontamentoAuxCalculo.dataInicio.split(' ')[0];

    let minutosApNovoInicial = 0;
    let minutosApNovoFinal = 0;

    let minutosApExistenteInicial = 0;
    let minutosApExistenteFinal = 0;

    this.arrayApontamentosHoje.forEach((apontamentoExistente) => {
      minutosApNovoInicial = FunctionsUtil.horaStringToNumber(
        apontamentoAuxCalculo.dataInicio.split(' ')[1]
      );
      minutosApNovoFinal = FunctionsUtil.horaStringToNumber(
        apontamentoAuxCalculo.dataFim ? apontamentoAuxCalculo.dataFim.split(' ')[1] : ''
      );

      minutosApExistenteInicial = FunctionsUtil.horaStringToNumber(
        apontamentoExistente.dataInicio.split(' ')[1]
      );
      minutosApExistenteFinal = FunctionsUtil.horaStringToNumber(
        apontamentoExistente.dataFim.split(' ')[1]
      );

      if (
        minutosApNovoInicial < minutosApExistenteInicial &&
        (minutosApNovoFinal > minutosApExistenteFinal ||
          minutosApNovoFinal <= minutosApExistenteFinal)
      ) {
        if (minutosApNovoFinal < minutosApExistenteFinal) {
          apontamentoAuxCalculo.dataFim =
            dia +
            ' ' +
            FunctionsUtil.horaNumberToString(minutosApNovoFinal) +
            ':00';
        } else {
          apontamentoAuxCalculo.dataFim =
            dia +
            ' ' +
            FunctionsUtil.horaNumberToString(minutosApExistenteInicial) +
            ':00';
        }

        apontamentoAuxCalculo.tempo = this.calculaDiferencaEmMinutos(
          apontamentoAuxCalculo.dataInicio.split(' ')[1],
          apontamentoAuxCalculo.dataFim.split(' ')[1]
        );
        listaFuturosApontamentos.push(apontamentoAuxCalculo);

        newRefApontamentoAuxCalculo = ObjetoUtil.novoObjetoSemReferencia(
          new AgendamentoGeral(),
          apontamentoAuxCalculo
        );
        newRefApontamentoAuxCalculo.dataInicio =
          dia +
          ' ' +
          FunctionsUtil.horaNumberToString(minutosApExistenteFinal) +
          ':01';
        newRefApontamentoAuxCalculo.dataFim =
          dia +
          ' ' +
          FunctionsUtil.horaNumberToString(minutosApNovoFinal) +
          ':00';
      }
    });

    minutosApNovoInicial = FunctionsUtil.horaStringToNumber(
      newRefApontamentoAuxCalculo.dataInicio.split(' ')[1]
    );
    minutosApNovoFinal = FunctionsUtil.horaStringToNumber(
      newRefApontamentoAuxCalculo.dataFim ? newRefApontamentoAuxCalculo.dataFim.split(' ')[1] : ''
    );

    if (
      minutosApNovoInicial >= minutosApExistenteFinal &&
      minutosApNovoInicial < minutosApNovoFinal
    ) {
      newRefApontamentoAuxCalculo.tempo = this.calculaDiferencaEmMinutos(
        newRefApontamentoAuxCalculo.dataInicio.split(' ')[1],
        newRefApontamentoAuxCalculo.dataFim ? newRefApontamentoAuxCalculo.dataFim.split(' ')[1] : ''
      );

      listaFuturosApontamentos.push(newRefApontamentoAuxCalculo);
    }

    if (listaFuturosApontamentos.length > 0) {
      try {
        let res =
          await this._agendamentoGeralDesenvolvimentoService.salvarLista(
            listaFuturosApontamentos
          );
        if (AmfUtil.validarResponse(res)) {
          this.listarApontamentosDiaUsuarioSelecionado();
          this.iniciarApontamento();
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(
          NotificationConst.TITLE_DEFAULT,
          error.message
        );
      }
    } else {
      this._notificationService.warning(
        NotificationConst.TITLE_DEFAULT,
        'Nenhum apontamento foi gerado!'
      );
    }
  }

  novoAgendamento() {
    this.txtCodigoApontamentoDesenvolvimento = 0;
    this.formulario.controls['dtData'].setValue(
      DateField.dateToString(this.dataAtual, 'yyyy-mm-dd')
    );
    this.visualizarIcones = true;
    this.formulario.controls['cmbUsuario'].setValue(this._usuario.id);
    this.iniciarApontamento();
  }

  voltaDia() {
    let dtDate = new Date(
      this.formulario.controls['dtData'].value + ' 00:00:00'
    );
    let dtDataMenosUm = new Date(
      this.formulario.controls['dtData'].value + ' 00:00:00'
    );
    dtDataMenosUm.setDate(dtDate.getDate() - 1);

    this.formulario.controls['dtData'].setValue(
      DateField.dateToString(dtDataMenosUm, 'yyyy-mm-dd')
    );
    this.dtData_change();
  }

  adiantaDia() {
    let dtDate = new Date(
      this.formulario.controls['dtData'].value + ' 00:00:00'
    );
    let dtDataMaisUm = new Date(
      this.formulario.controls['dtData'].value + ' 00:00:00'
    );
    dtDataMaisUm.setDate(dtDate.getDate() + 1);
    this.formulario.controls['dtData'].setValue(
      DateField.dateToString(dtDataMaisUm, 'yyyy-mm-dd')
    );
    this.dtData_change();
  }

  private async listarAtividadesApontamentoAtivas() {
    let filtros = new Array<Filtro>();
    try {
      filtros.push(new Filtro(FiltroConst.ATIVIDADE_APONTAMENTO_STATUS, 'A'));
      filtros.push(
        new Filtro(
          FiltroConst.ATIVIDADE_APONTAMENTO_ID_DEPARTAMENTO,
          this._usuario.departamento.id.toString()
        )
      );

      let res = await this._atividadeGeral.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.cmbAtividadeApontamento = res.data.body;
        this.cmbAtividadeApontamentoOptions = res.data.body.map(
          (atividade: any) => new Option(`${atividade.nome}`, atividade.id)
        );
        if (
          this.apontamentoDesenvolvimento &&
          this.apontamentoDesenvolvimento.fkIdWebAtividadeGeral > 0
        ) {
          this.formulario.controls['cmbAtividadeApontamento'].setValue(
            this.apontamentoDesenvolvimento.fkIdWebAtividadeGeral
          );
        }
      } else {
        this._alertService.message(
          NotificationConst.TITLE_WARNING,
          'Não existe atividade de apontamento cadastrada para este Departamento.' +
            '\nPor favor cadastre no menu: Geral >> Cadastro de Tabelas >> Tipos de Agendamentos Técnico.'
        );
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  async cmbProjeto_change() {
    if (this.formulario.controls['cmbProjeto'].value) {
      let projetoSelecionado = this.cmbProjeto.find(
        (projeto) => projeto.id == this.formulario.controls['cmbProjeto'].value
      );

      const dtData = new Date(
        this.formulario.controls['dtData'].value + ' 00:00:00'
      );
      this.formulario.controls['cmbSprint'].setValue(
        this._utilitarioService.getSprint(dtData, projetoSelecionado)
      );
      await this.listarAtividadesApontamentoPorProjeto();
    } else {
      this.formulario.controls['cmbSprint'].setValue('');

      if (this.equipeSemProjeto) {
        if (this.algumaEquipeSemProjeto) {
          await this.listarAtividadesApontamentoAtivas();
        } else {
          this.cmbAtividadeApontamentoOptions = new Array();
          this.formulario.controls['cmbAtividadeApontamento'].setValue('');
        }
      } else {
        await this.listarAtividadesApontamentoAtivas();
      }
    }
  }

  async cmbUsuario_change() {
    this.formulario.controls['txtObservacao'].setValue('');
    if (this.formulario.controls['cmbUsuario'].value) {
      this.localizarUsuarioSelecionado();
      this.alterando = false;
      await this.listarApontamentosDiaUsuarioSelecionado();
      this.habilitarEdicao();
    }
  }

  private habilitarEdicao() {
    let dtData = new Date(
      this.formulario.controls['dtData'].value + ' 00:00:00'
    );

    if (
      !this.apontamentoDesenvolvimentoAlterarOutros &&
      this._usuario.id != this.formulario.controls['cmbUsuario'].value
    ) {
      this.apenasVisualizar = true;
    } else if (
      this.formulario.controls['dtData'].value &&
      this.doisDiasAtras &&
      dtData.getTime() < this.doisDiasAtras.getTime() &&
      !FunctionsUtil.verificarAcaoUsuario(
        UsuarioAcaoConst.APONTAMENTO_PASSADO,
        this._usuarioAcao,
        this._usuario.id
      )
    ) {
      this.apenasVisualizar = true;
    } else {
      this.apenasVisualizar = false;
    }

    this.disableEnabled(this.apenasVisualizar);
  }

  private async iniciarApontamento(
    buscarData: Boolean = true,
    limparCampos: Boolean = true
  ) {
    this.alterando = false;
    this.apontamentoDesenvolvimento = new AgendamentoGeral();
    this.habilitarEdicao();
    if (limparCampos) {
      this.formulario.controls['cmbAtividadeApontamento'].setValue('');
      this.formulario.controls['txtHorarioInicio'].setValue('');
      this.formulario.controls['txtHorarioFim'].setValue('');
      this.formulario.controls['txtObservacao'].setValue('');
      this.formulario.controls['txtTicket'].setValue('');
    }
    if (buscarData) {
      this.dataAtualServidor();
    } else {
      this.visualizarIcones = true;
    }

    this.horaFinalAtualServidor();
  }

  private async localizarUltimoApontamentoGeral() {
    try {
      let res =
        await this._agendamentoGeralDesenvolvimentoService.localizarUltimoApontamentoGeral(
          this.formulario.controls['cmbUsuario'].value
        );
      this.ultimoApontamentoGeral = new AgendamentoGeral();
      if (AmfUtil.validarResponse(res)) {
        this.ultimoApontamentoGeral = res.data.body;
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  private async listarAtividadesApontamentoPorProjeto() {
    let filtros = new Array<Filtro>();

    try {
      filtros.push(
        new Filtro(
          FiltroConst.ATIVIDADE_APONTAMENTO_ID_PROJETO,
          this.formulario.controls['cmbProjeto'].value
        )
      );
      filtros.push(
        new Filtro(
          FiltroConst.ATIVIDADE_APONTAMENTO_ID_DEPARTAMENTO,
          this._usuario.departamento.id.toString()
        )
      );

      let res = await this._atividadeGeral.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.cmbAtividadeApontamentoOptions = res.data.body.map(
          (atividade: any) => new Option(`${atividade.nome}`, atividade.id)
        );
        if (
          this.apontamentoDesenvolvimento &&
          this.apontamentoDesenvolvimento.fkIdWebAtividadeGeral > 0
        ) {
          this.formulario.controls['cmbAtividadeApontamento'].setValue(
            this.apontamentoDesenvolvimento.fkIdWebAtividadeGeral.toString()
          );
        }
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  async verificarEquipeDoUsuarioSelecionado() {
    let arrayFkEquipes = [];
    this.algumaEquipeSemProjeto = false;
    this.formulario.controls['cmbProjeto'].setValue('');
    this.formulario.controls['cmbSprint'].setValue('');
    this.equipeSemProjeto = false;

    this.equipeSemProjeto = false;
    if (this.usuarioSelecionado.equipes) {
      if (this.usuarioSelecionado.equipes.length > 1) {
        this.usuarioSelecionado.equipes.forEach((usuarioEquipe) => {
          let equipe: Equipe = usuarioEquipe.equipe;
          if (equipe.semProjeto) {
            this.algumaEquipeSemProjeto = true;
          }
          arrayFkEquipes.push(equipe.id);
        });
      } else {
        let equipeUnica: Equipe = this.usuarioSelecionado.equipes[0].equipe;
        if (equipeUnica.semProjeto) {
          this.equipeSemProjeto = true;
        } else {
          arrayFkEquipes.push(equipeUnica.id);
        }
      }

      if (!this.equipeSemProjeto) {
        if (this.algumaEquipeSemProjeto) {
          await this.listarAtividadesApontamentoAtivas();
        } else {
          this.cmbAtividadeApontamentoOptions = [];
          this.formulario.controls['cmbAtividadeApontamento'].setValue('');
        }
        await this.listarProjetoAberto(arrayFkEquipes);
      } else {
        await this.listarAtividadesApontamentoAtivas();
      }
    } else {
      this._cmbProjeto = new Array();
      await this.listarAtividadesApontamentoAtivas();
    }
  }

  private async localizarUsuarioSelecionado() {
    try {
      let res = await this._usuarioService.localizar(
        this.formulario.controls['cmbUsuario'].value
      );
      if (AmfUtil.validarResponse(res)) {
        this.usuarioSelecionado = res.data.body;
        await this.verificarEquipeDoUsuarioSelecionado();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  private async listarProjetoAberto(arrayFkEquipes: Array<any>) {
    let idEquipesUsuario = '';

    for (let i = 0; i < arrayFkEquipes.length; i++) {
      if (i == arrayFkEquipes.length - 1) {
        idEquipesUsuario += arrayFkEquipes[i];
      } else {
        idEquipesUsuario += arrayFkEquipes[i] + ', ';
      }
    }

    let filtroEquipes: Filtro = new Filtro(
      FiltroConst.PROJETO_ID_EQUIPES,
      idEquipesUsuario
    );
    let filtros = new Array();
    filtros.push(filtroEquipes);

    try {
      let res = await this._projetoService.listarAbertos(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.cmbProjeto = res.data.body;
        this._cmbProjeto = res.data.body.map(
          (projetos: Projeto) =>
            new Option(`${projetos.milestoneAtivo}`, projetos.id.toString())
        );

        if (this.alterando) {
          this.formulario.controls['cmbProjeto'].setValue(
            this.apontamentoDesenvolvimento.fkIdWebProjeto
          );
          return;
        }
        let equipeSelecionada =
          this._usuario.equipeSelecionada.id != 0
            ? this._usuario.equipeSelecionada.equipe
            : this._usuario.equipes[0].equipe;
        let outraequipe = this.cmbProjeto.find(
          (projeto) => projeto.id == equipeSelecionada.fkIdWebProjeto
        );

        if (this.usuarioSelecionado && equipeSelecionada && outraequipe) {
          if (!equipeSelecionada.semProjeto) {
            this.formulario.controls['cmbProjeto'].setValue(
              equipeSelecionada.fkIdWebProjeto
            );
          }
          let dtData = new Date(
            this.formulario.controls['dtData'].value + ' 00:00:00'
          );
          let projeto = this.cmbProjeto.find(
            (p) => p.id == this.formulario.controls['cmbProjeto'].value
          );

          if (this.formulario.controls['cmbProjeto'].value) {
            this.formulario.controls['cmbSprint'].setValue(
              this._utilitarioService.getSprint(dtData, projeto)
            );
          }
        }
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  private async horaInicialDoUltimoApontamento() {
    let hoje = DateField.dateToString(new Date(), 'YYYY-MM-DD');
    let dtData = this.formulario.controls['dtData'].value.toString();

    if (dtData == hoje) {
      try {
        let res =
          await this._agendamentoGeralDesenvolvimentoService.localizarUltimoApontamentoDesconsideraHorarioAlmoco(
            this._usuario.id
          );
        let horaFinalDoUltimoApontamento = '';
        this.formulario.controls['txtHorarioInicio'].setValue('08:00');
        if (AmfUtil.validarResponse(res)) {
          this.ultimoApontamento = res.data.body;
          horaFinalDoUltimoApontamento =
            this.ultimoApontamento.dataFim
              ? this.ultimoApontamento.dataFim.split(' ')[1]
              : '';
          this.formulario.controls['txtHorarioInicio'].setValue(
            horaFinalDoUltimoApontamento.substring(0, 5)
          );

          if (
            this.formulario.controls['txtHorarioInicio'].value.substring(
              0,
              5
            ) == '0000'
          ) {
            this.formulario.controls['txtHorarioInicio'].setValue(
              this.horaAtualServidor
            );
          }

          if (
            Number(
              horaFinalDoUltimoApontamento.substring(0, 5).replace(':', '')
            ) >
            Number(
              this.formulario.controls['txtHorarioFim'].value.replace(':', '')
            )
          ) {
            this.formulario.controls['txtHorarioFim'].setValue(
              horaFinalDoUltimoApontamento.substring(0, 5) + ':00'
            );
          }
        }
      } catch (e: any) {
        console.error(e);
        this._notificationService.error(
          NotificationConst.TITLE_DEFAULT,
          e.message
        );
      }
    }
  }

  private async horaFinalAtualServidor() {
    try {
      let res = await this._utilitarioService.horarioAtual('HH:MM');
      if (AmfUtil.validarResponse(res)) {
        this.horaAtualServidor = res.data.body;

        if (!this.formulario.controls['txtHorarioFim'].value) {
          this.formulario.controls['txtHorarioFim'].setValue(
            this.horaAtualServidor
          );
        }
        if (!this.formulario.controls['txtHorarioInicio'].value) {
          this.horaInicialDoUltimoApontamento();
        }
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  private async listarApontamentosDiaUsuarioSelecionado() {
    if (!this.formulario.controls['dtData'].value) {
      this.arrayApontamentosHoje = new Array();
      return;
    }

    await this.permissoesOutros();

    let diaSelecionadoString = this.formulario.controls['dtData'].value;

    let filtroTecnico: Filtro = new Filtro(
      FiltroConst.APONTAMENTO_ID_USUARIO,
      this.formulario.controls['cmbUsuario'].value
    );
    let filtroDataDe: Filtro = new Filtro(
      FiltroConst.APONTAMENTO_DIA_DE,
      diaSelecionadoString
    );
    let filtroDataAte: Filtro = new Filtro(
      FiltroConst.APONTAMENTO_DIA_ATE,
      diaSelecionadoString
    );
    let filtroStatus: Filtro = new Filtro(
      FiltroConst.APONTAMENTO_TIPO,
      AgendamentoGeral.REALIZADO
    );

    let filtros = new Array();
    filtros.push(filtroTecnico);
    filtros.push(filtroDataDe);
    filtros.push(filtroDataAte);
    filtros.push(filtroStatus);

    try {
      let res = await this._agendamentoGeralDesenvolvimentoService.listar(
        filtros
      );
      if (AmfUtil.validarResponse(res)) {
        this.arrayApontamentosHoje = res.data.body;
        this.gdApontamentosDia = this.arrayApontamentosHoje;
        this.calcularHoraTotal();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  private async listarFeriados() {
    try {
      let res = await this._feriadoService.listar(new Array());

      if (AmfUtil.validarResponse(res)) {
        this.doisDiasAtras =
          this._utilitarioService.calcularUltimoDiaTrabalhado(
            res.data.body,
            this.dataAtual
          );
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  dtData_change() {
    this.alterando = false;
    this.iniciarApontamento(false, false);
    this.formulario.controls['txtObservacao'].setValue('');
    this.disableEnabled(false);

    if (!this.formulario.controls['dtData'].value) {
      return;
    }

    if (
      new Date(this.formulario.controls['dtData'].value + ' 00:00:00') >
      this.dataAtual
    ) {
      this._alertService.message(
        NotificationConst.TITLE_ATENCAO,
        'Data digitada não pode ser maior que hoje!'
      );
      this.formulario.controls['dtData'].setValue(
        DateField.dateToString(this.dataAtual, 'yyyy-mm-dd')
      );
      return;
    } else if (
      this.formulario.controls['dtData'].value &&
      this.doisDiasAtras != null &&
      new Date(this.formulario.controls['dtData'].value + ' 00:00:00') <
        this.doisDiasAtras &&
      !FunctionsUtil.verificarAcaoUsuario(
        UsuarioAcaoConst.APONTAMENTO_PASSADO,
        this._usuarioAcao,
        this._usuario.id
      )
    ) {
      this.apenasVisualizar = true;
      this.visualizarIcones = false;
    } else {
      this.habilitarEdicao();
      this.visualizarIcones = true;
    }

    this.disableEnabled(this.apenasVisualizar);

    if (this.formulario.controls['cmbUsuario'].value) {
      this.listarApontamentosDiaUsuarioSelecionado();
    }

    if (this.formulario.controls['dtData'].value && !this.apenasVisualizar) {
      if (this.formulario.controls['cmbProjeto'].value) {
        try {
          let dtData = new Date(
            this.formulario.controls['dtData'].value + ' 00:00:00'
          );
          let projeto = this.cmbProjeto.find(
            (p) => p.id == this.formulario.controls['cmbProjeto'].value
          );
          this.formulario.controls['cmbSprint'].setValue(
            this._utilitarioService.getSprint(dtData, projeto)
          );
        } catch (e: any) {
          console.error(e);
          this._notificationService.error(
            NotificationConst.TITLE_DEFAULT,
            e.message
          );
          this.formulario.controls['cmbSprint'].setValue('');
        }
      }
    }
  }

  private async dataAtualServidor() {
    try {
      let res = await this._utilitarioService.dataAtual('YYYY-MM-DD');
      this.dataAtual = new Date();

      await this.listarFeriados();

      if (!this.formulario.controls['dtData'].value) {
        this.formulario.controls['dtData'].setValue(res.data.body);
        this.dtData_change();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  private async listarUsuarios() {
    try {
      let filtros = new Array<Filtro>();
      filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, 'N'));

      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.tecnicos = res.data.body;
        this._cmbUsuarios = this.tecnicos.map(
          (tecnico) =>
            new Option(`${tecnico.id} - ${tecnico.nomeTecnico}`, tecnico.id)
        );

        if (
          this.apontamentoDesenvolvimento &&
          this.apontamentoDesenvolvimento.fkIdWebUsuario > 0
        ) {
          this.formulario.controls['cmbUsuario'].setValue(
            this.apontamentoDesenvolvimento.fkIdWebUsuario
          );
          await this.cmbUsuario_change();
        } else {
          if (this.idUsuario != '') {
            this.formulario.controls['cmbUsuario'].setValue(this.idUsuario);
            await this.cmbUsuario_change();
            this.pesquisaUsuario_FocusOut();
          } else {
            this.formulario.controls['cmbUsuario'].setValue('');
          }
        }
      } else {
        this._notificationService.warning(
          NotificationConst.TITLE_ATENCAO,
          'Não existem usuários cadastrados no sistema.\n' +
            'Por favor cadastre no menu Geral >> Usuários >> Novo Usuário.'
        );
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  pesquisaUsuario_FocusOut() {
    if (this.formulario.controls['cmbUsuario'].value) {
      if (this.tecnicos.length == 0) {
        return;
      }

      if (!this.equipeSemProjeto && !this.apenasVisualizar) {
        this.formulario.controls['cmbProjeto'].setErrors({ invalido: true });
      }
    } else {
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        'Usuário não existe!'
      );
    }
  }

  async editarAgendamento(row: any) {
    this.apenasVisualizar = false;
    this.habilitarEdicao();
    await this.alterarRegistro(row, true);
  }

  async alterarRegistro(apontamento: AgendamentoGeral, editar = false) {
    this.apontamentoDesenvolvimento = apontamento;
    editar
      ? (this.txtCodigoApontamentoDesenvolvimento = apontamento.id)
      : (this.txtCodigoApontamentoDesenvolvimento = 0);

    let cmbProjeto = this.cmbProjeto.find(
      (projeto) => projeto.fkIdWebProjeto == apontamento.fkIdWebProjeto
    );

    if (cmbProjeto) {
      this.formulario.controls['cmbProjeto'].setValue(
        apontamento.fkIdWebProjeto
      );
      await this.localizarUsuarioSelecionado();
    } else if (this.equipeSemProjeto) {
      await this.listarAtividadesApontamentoAtivas();
    } else {
      this.apenasVisualizar = true;
      this.formulario.controls['cmbProjeto'].setValue('');
      this.formulario.controls['cmbProjeto'].setValue(
        apontamento.fkIdWebProjeto
      );
      this.formulario.controls['cmbAtividadeApontamento'].setValue('');
      this.formulario.controls['cmbAtividadeApontamento'].setValue(
        apontamento.fkIdWebAtividadeGeral
      );
      this.formulario.controls['cmbSprint'].setValue('');
      this.formulario.controls['cmbSprint'].setValue(apontamento.sprint);
    }

    this.formulario.controls['dtData'].setValue(
      apontamento.dataInicio.split(' ')[0]
    );
    this.formulario.controls['txtHorarioInicio'].setValue(
      apontamento.dataInicio.split(' ')[1].split(':01')[0]
    );
    this.formulario.controls['txtHorarioFim'].setValue(
      apontamento.dataFim ? apontamento.dataFim.split(' ')[1] : ''
    );
    this.formulario.controls['txtTicket'].setValue(
      apontamento.ticket == 0 ? '' : apontamento.ticket
    );
    this.formulario.controls['txtObservacao'].setValue(apontamento.descricao);

    this.alterando = true;
  }

  async detalhes(event: any) {
    if (event.type == 'click' && event.cellIndex != 4 && event.cellIndex != 5) {
      this.editarAgendamento(event.row);
      this.disableEnabled(true);
    } else if (event.type == 'dblclick' && event.cellIndex == 4) {
      this.alterarOrdemServico(event.row.ticket);
    }
  }

  disableEnabled(disable: boolean) {
    if (disable) {
      this.formulario.controls['cmbProjeto'].disable();
      this.formulario.controls['cmbAtividadeApontamento'].disable();
      this.formulario.controls['txtHorarioInicio'].disable();
      this.formulario.controls['txtHorarioFim'].disable();
      this.formulario.controls['txtTicket'].disable();
      this.formulario.controls['txtObservacao'].disable();
      return;
    }
    this.formulario.controls['cmbProjeto'].enable();
    this.formulario.controls['cmbAtividadeApontamento'].enable();
    this.formulario.controls['txtHorarioInicio'].enable();
    this.formulario.controls['txtHorarioFim'].enable();
    this.formulario.controls['txtTicket'].enable();
    this.formulario.controls['txtObservacao'].enable();
  }

  private calcularHoraTotal() {
    this.lblTotalHorasApontadas = '';
    let minutosFormat = 0;
    this.gdApontamentosDia.forEach((apontamentos) => {
      let horaInicio = apontamentos.horaInicio.toString().split(':');
      horaInicio = DateField.horaPraMinutos(
        Number(horaInicio[0]),
        Number(horaInicio[1])
      );
      let horaFim = apontamentos.horaFim.toString().split(':');
      horaFim = DateField.horaPraMinutos(
        Number(horaFim[0]),
        Number(horaFim[1])
      );
      minutosFormat += horaFim - horaInicio;
    });

    this.lblTotalHorasApontadas = DateField.minutosParaHoras(minutosFormat);
  }

  onOpenTicket(codOrd: number) {
    this._homeComponent.openTicket(codOrd);
  }

  async alterarOrdemServico(codigoOS: number) {
    this._homeComponent.openOrdemServico(codigoOS, true, false);
  }

  onClose() {
    this.limparCampos();
    this.visible = false;
    this._cardManagerService.removeCard(this.cardName);
  }

  limparCampos() {
    this.formulario.reset();
    this._cmbProjeto = [];
    this._cmbUsuarios = [];
    this.cmbAtividadeApontamentoOptions = [];
    this.gdApontamentosDia = [];
  }

  private async carregartickets() {
    try {
      let filtros = new Array<Filtro>();
      filtros.push(
        new Filtro(
          FiltroConst.TICKET_INTERVALO_INICIO,
          DateField.dateToString(this.dataAtual, 'YYYY-MM-DD') + ' 00:00'
        )
      );
      filtros.push(
        new Filtro(
          FiltroConst.TICKET_INTERVALO_FIM,
          DateField.dateToString(this.dataAtual, 'YYYY-MM-DD') + ' 23:59'
        )
      );
      filtros.push(new Filtro(FiltroConst.TICKET_USUARIO, this._usuario.login));
      let res = await this._ticketService.listarTicketUsuario(filtros);
      if (AmfUtil.validarResponse(res)) {
        let ticketUsuarioResult = res.data.body;
        this.ticketSelectOptions = ticketUsuarioResult.map(
          (ticket: Ticket) =>
            new Option(`${ticket.id} - ${ticket.summary}`, ticket.id.toString())
        );
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {
    if (
      this.visible &&
      this._cardManagerService.getLastCard() === this.cardName
    )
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
