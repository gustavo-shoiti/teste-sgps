import { Component, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Ticket } from 'src/app/model/trac/ticket';
import { Equipe } from 'src/app/model/web/equipe';
import { Feriado } from 'src/app/model/web/feriado';
import { Projeto } from 'src/app/model/web/projeto';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioEquipe } from 'src/app/model/web/usuario-equipe';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { TicketService } from 'src/app/service/web/ticket.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { FeriadoService } from 'src/app/service/web/feriado.service';
import { DateField } from 'src/app/util/date-field-util';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { Suptec } from 'src/app/model/sgps/suptec';
import { Protec } from 'src/app/model/sgps/protec';
import { TipoAtendimento } from 'src/app/const/tipo-atendimento';
import { ProjetoUtil } from 'src/app/util/projeto-util';
import { TelaListagemAbrirOsProjetoComponent } from './tela-listagem-abrir-os-projeto/tela-listagem-abrir-os-projeto.component';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AlertConst } from 'src/app/const/alert-const';
import { AmfUtil } from 'src/app/util/amf-util';
import { StringUtil } from 'src/app/util/string-util';

@Component({
  selector: 'app-tela-filtro-abrir-os-projeto',
  templateUrl: './tela-filtro-abrir-os-projeto.component.html',
  styleUrls: ['./tela-filtro-abrir-os-projeto.component.scss']
})
export class TelaFiltroAbrirOsProjetoComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;
  @ViewChild('telaListagemAbrirOsProjeto', { static: false }) telaListagemAbrirOsProjeto!: TelaListagemAbrirOsProjetoComponent;
  formulario!: FormGroup;

  private FORMATO_DATA_YYYYMMDD_BARRA: string = "YYYY/MM/DD";
  private FORMATO_DATA_DDMMYYYY_BARRA: string = "DD/MM/YYYY";
  private FORMATO_DATA_YYYYMMDD: string = "YYYYMMDD";

  titulo = 'Selecione o Apontamento';

  arrayOrdensServico = new Array();
  selectedProjeto = "";
  projeto = new Projeto();
  feriados = Array();

  feriadoProjetoAnterior!: Feriado;
  feriadoProjetoAtual!: Feriado;
  usuario = new Usuario;
  equipe = new Equipe;

  selectEquipes = new Array();
  selectedEquipe = "";
  equipes: UsuarioEquipe[] = [];
  projetos: Projeto[] = [];
  projetosOptions = new Array();
  tickets: Ticket[] = [];

  isCopiarProjetoAnterior: boolean = false;

  constructor(
    private _usuarioStorage: UsuarioStorageService,
    private _projetoService: ProjetoService,
    private _notificationService: NotificationService,
    private _alertService: AlertService,
    private _ticketService: TicketService,
    private _equipeService: EquipeService,
    private _feriadoService: FeriadoService) { }

  open() {
    this.usuario = this._usuarioStorage.get();
    this.carregarEquipes();
    this.modal.show();
  }

  private async carregarEquipes() {
    this.equipes = this.usuario.equipes;
    this.popularCmbEquipes();
  }

  private popularCmbEquipes() {
    let equipeUsuario = new Array<UsuarioEquipe>();
    for (let equipe of this.equipes) {
      equipeUsuario.push(equipe);
    }
    this.selectEquipes = equipeUsuario.map(
      (equipe: any) => ({ 'label': equipe.equipe.descricao, 'value': equipe.equipe.id })
    );
    this.selectedEquipe = equipeUsuario[0].equipe.id.toString();
    this.cmbEquipeChange();
  }

  cmbEquipeChange() {
    if (this.selectedEquipe == null) {
      return;
    }
    let equipe = this.equipes.find(equipe => equipe.equipe.id == Number(this.selectedEquipe)) || new UsuarioEquipe();
    if (equipe.equipe.id != 0) {
      this.carregarProjetosEquipe();
    }
  }

  private async carregarProjetosEquipe() {
    let filtros: Filtro[] = [];
    let filtro: Filtro;
    filtro = new Filtro(FiltroConst.PROJETO_ID_EQUIPE, this.selectedEquipe);
    filtros.push(filtro);

    let res = await this._projetoService.listarAbertos(filtros);
    this.projetos = res.data.body;

    this.projetosOptions = res.data.body.map(
      (milestone: any) => ({ 'label': milestone.milestoneAtivo, 'value': milestone.id })
    );
  }

  async cmbProjetoChange() {
    this.listarFeriados();
    try {
      let res = await this._equipeService.localizar(Number(this.selectedEquipe));
      if (AmfUtil.validarResponse(res)) {
        this.equipe = res.data.body as Equipe;
      } else {
        this.equipe = new Equipe;
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message)
    }
  }

  private async listarFeriados() {
    try {
      let projeto = this.projetos.find(projeto => projeto.id == Number(this.selectedProjeto)) || new Projeto();
      let res = await this._feriadoService.listarParaApontamento(projeto.dtInicioProj, projeto.dtFimProj);
      this.feriados = res.data.body;
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message)
    }
  }

  validarCampos() {
    if (!this.selectedEquipe) {
      this._notificationService.warning(NotificationConst.TITLE_WARNING, `Existe campos invalidos`);
      return;
    }
    if (!this.selectedProjeto) {
      this._notificationService.warning(NotificationConst.TITLE_WARNING, `Existe campos invalidos`);
      return;
    }
    this.visualizarOS();
  }

  private visualizarOS() {
    this.projeto = this.projetos.find(projeto => projeto.id == Number(this.selectedProjeto)) || new Projeto();
    if (this.equipe.id == 0) {
      this._alertService.message(`Atenção!`, `Este projeto não está associado a uma Equipe.`);
      return;
    }

    let arraySP12 = new Array();
    let arrayRetrospectiva = new Array();
    let arrayReview = new Array();
    let arrayReuniaoMensal = new Array();
    let arrayEncerramentoProjeto = new Array();
    let arrayAuditoriaGC = new Array();
    let arrayAuditoriaGQA = new Array();
    let arrayGeracaoBaseline = new Array();
    let arrayAlteracaoTicket = new Array();
    let dataInicial: Date = new Date(this.projeto.dtInicioProj);
    let dataFinal: Date = new Date(this.projeto.dtFimProj);

    let diaBaseline: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaBaseline);
    let baselinePlanejamento: string;
    let datasBaseline = new Array;
    let datasBaselineNaoRepetidas = new Array();
    let diaAuditoriaGC: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaAuditoriaGC);
    let diaAuditoriaGQA: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaAuditoriaGQA);
    let diaEncerramento: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaEncerramento);
    let diaGeracaoBaseline: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaGeracaoBaseline);
    let diaRetrospectiva: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaRetrospectiva);
    let diaReuniaoMensal: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaReuniaoMensal);
    let diaReview: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaReview);
    let diaSp1: number = FunctionsUtil.retornarDiaSemanaNumero(this.projeto.diaSp1);

    while (dataInicial.getDay() != diaBaseline) {
      dataInicial.setDate(dataInicial.getDate() - 1);
    }
    if (this.isFeriado(dataInicial)) {
      dataInicial.setDate(dataInicial.getDate() - 1);
    }
    baselinePlanejamento = DateField.dateToString(new Date(dataInicial), this.FORMATO_DATA_YYYYMMDD) + "BP";

    //Volta a dataInicial do projeto.
    console.log('this.projeto.dtInicioProj ', this.projeto.dtInicioProj);
    dataInicial = new Date(this.projeto.dtInicioProj);
    let qtdeDiasEntreBaseline: number = 1;

    if (this.projeto.qtdeBaseline == 1) {
      qtdeDiasEntreBaseline = 21;
    } else if (this.projeto.qtdeBaseline == 2) {
      qtdeDiasEntreBaseline = 7;
    }
    dataInicial.setDate(dataInicial.getDate() + qtdeDiasEntreBaseline);
    while (FunctionsUtil.diasDeDiferenca(dataInicial, dataFinal) >= 0) {
      let dateCopy = new Date(dataInicial)
      if (dataInicial.getDay() == diaBaseline) {
        datasBaseline.push(dateCopy);

        if (this.projeto.qtdeBaseline == 2) {
          datasBaseline.push(dateCopy);
          datasBaselineNaoRepetidas.push(dateCopy);
        } else if (this.projeto.qtdeBaseline == 1) {
          datasBaseline.push(dateCopy);
          datasBaseline.push(dateCopy);
          datasBaseline.push(dateCopy);
          datasBaselineNaoRepetidas.push(dateCopy);
        } else {
          datasBaselineNaoRepetidas.push(dateCopy);
        }
        dataInicial.setDate(dataInicial.getDate() + qtdeDiasEntreBaseline);
      }
      dataInicial.setDate(dataInicial.getDate() + 1);
    }

    let baselinesCriadas: Boolean = false;
    let SprintAtual: number = 0;

    for (let d: number = 0; d < datasBaselineNaoRepetidas.length; d++) {
      let dataBaseline: Date = datasBaselineNaoRepetidas[d];
      if (dataBaseline.getDay() == diaGeracaoBaseline) {
        let dataBaselineAux: string = DateField.dateToString(new Date(dataBaseline), this.FORMATO_DATA_DDMMYYYY_BARRA)?? ""
        if (this.isFeriado(dataBaseline)) {
          dataBaseline.setDate(dataBaseline.getDate() - 1);
        }
        let baselineAtualAux: string = DateField.dateToString(new Date(dataBaseline), this.FORMATO_DATA_YYYYMMDD)?? ""
        if (this.projeto.qtdeBaseline == 1) {
          baselineAtualAux += "BE";
        } else if (this.projeto.qtdeBaseline == 2) {
          baselineAtualAux += d < 2 ? "B1" : "B2";
        } else {
          baselineAtualAux += "B" + (d + 1);
        }

        arrayGeracaoBaseline.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("GERACAO BASELINE-" + this.projeto.milestoneAtivo + " - BASELINE " + baselineAtualAux + " - "), dataBaselineAux.toString(), dataBaselineAux));
        baselinesCriadas = true;
      }
    }

    dataInicial = new Date(this.projeto.dtInicioProj);

    let dataAtual: string = "";
    let dataBaselineString: string = "";
    let baselineAtual: string = "";
    let baselineAnterior: string = "";
    let numeroBaseline: string = "";
    let numeroBaselineAnterior: string = "";

    let sprint: number;
    let SprintAnterior: number;

    let ordemServico: OrdemServico;

    while (FunctionsUtil.diasDeDiferenca(dataInicial, dataFinal) >= 0) {
      sprint = Number(ProjetoUtil.getSprint(dataInicial, this.projeto)) - 1;
      dataBaselineString = DateField.dateToString(datasBaseline[sprint], this.FORMATO_DATA_DDMMYYYY_BARRA);
      dataAtual = DateField.dateToString(new Date(dataInicial), this.FORMATO_DATA_DDMMYYYY_BARRA)?? ""

      if (this.projeto.qtdeBaseline == 1) {
        numeroBaseline = "BE";
        numeroBaselineAnterior = "BE";
      } else if (this.projeto.qtdeBaseline == 2) {
        numeroBaseline = sprint < 2 ? "B1" : "B2";
        numeroBaselineAnterior = (sprint - 1) < 2 ? "B1" : "B2";
      } else {
        numeroBaseline = "B" + (sprint + 1);
        numeroBaselineAnterior = "B" + sprint;
      }
      SprintAtual = sprint + 1;
      SprintAnterior = sprint;
      let dataBaselineAtual: Date = datasBaseline[sprint];
      let dataBaselineAnterior: Date = datasBaseline[sprint];
      if (this.isFeriado(dataBaselineAtual)) {
        dataInicial.setDate(dataInicial.getDate() - 1);
      }
      if (this.isFeriado(dataBaselineAnterior)) {
        dataInicial.setDate(dataInicial.getDate() - 1);
      }

      baselineAtual = DateField.dateToString(new Date(dataBaselineAtual), this.FORMATO_DATA_YYYYMMDD) + numeroBaseline;
      baselineAnterior = DateField.dateToString(new Date(dataBaselineAnterior), this.FORMATO_DATA_YYYYMMDD) + numeroBaselineAnterior;

      //SP1 criada para todas as Sprints
      if (dataInicial.getDay() == diaSp1) {
        arraySP12.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("SP1/2 - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAtual + " - " + dataAtual), dataBaselineString));
      }
      if (Number(ProjetoUtil.getSprint(dataInicial, this.projeto)) == 1) {
        if (dataInicial.getDay() == diaAuditoriaGC) {
          ordemServico = this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("AUDITORIA DE GC - " + this.projeto.milestoneAtivo + " - BASELINE " + baselinePlanejamento + " - "), dataBaselineString, dataAtual);
          arrayAuditoriaGC.push(ordemServico);
        }
        if (dataInicial.getDay() == diaAuditoriaGQA) {
          arrayAuditoriaGQA.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("AUDITORIA DE GQA - " + this.projeto.milestoneAtivo + " - BASELINE " + baselinePlanejamento + " -"), dataBaselineString, dataAtual));
        }
      }

      if (Number(ProjetoUtil.getSprint(dataInicial, this.projeto)) > 1) {
        if (dataInicial.getDay() == diaRetrospectiva) {
          arrayRetrospectiva.push(this.criarOrdemServico(SprintAnterior, "RETROSPECTIVA - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " - ", dataBaselineString, dataAtual));
          arrayAlteracaoTicket.push(this.criarOrdemServico(SprintAnterior, FunctionsUtil.removeAcentos("ALTERACAO TICKET-" + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " - "), dataBaselineString, dataAtual));
        }
        if (dataInicial.getDay() == diaReview) {
          arrayReview.push(this.criarOrdemServico(SprintAnterior, FunctionsUtil.removeAcentos("REVIEW - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " - " + dataAtual), dataBaselineString));
        }
        if (Number(ProjetoUtil.getSprint(dataInicial, this.projeto)) == 4 && dataInicial.getDay() == diaReuniaoMensal && (this.projeto.equipeReuniaoMensal != null && this.projeto.equipeReuniaoMensal != "")) {
          arrayReuniaoMensal.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("REUNIAO MENSAL DO DESENVOLVIMENTO - " + this.projeto.equipeReuniaoMensal + " - " + dataAtual), dataBaselineString));
        }
        if (this.projeto.qtdeBaseline == 4) {
          if (dataInicial.getDay() == diaGeracaoBaseline && !baselinesCriadas) {
            arrayGeracaoBaseline.push(this.criarOrdemServico(SprintAnterior, FunctionsUtil.removeAcentos("GERACAO BASELINE-" + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " - "), dataBaselineString, dataAtual));
          }
          if (dataInicial.getDay() == diaAuditoriaGC) {
            ordemServico = this.criarOrdemServico(SprintAnterior, FunctionsUtil.removeAcentos("AUDITORIA DE GC - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " - "), dataBaselineString, dataAtual)
            arrayAuditoriaGC.push(ordemServico);
          }
          if (dataInicial.getDay() == diaAuditoriaGQA) {
            arrayAuditoriaGQA.push(this.criarOrdemServico(SprintAnterior, FunctionsUtil.removeAcentos("AUDITORIA DE GQA - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " -"), dataBaselineString, dataAtual));
          }
        } else if (this.projeto.qtdeBaseline == 2) {
          if (Number(ProjetoUtil.getSprint(dataInicial, this.projeto)) == 3) {
            if (dataInicial.getDay() == diaGeracaoBaseline && !baselinesCriadas) {
              arrayGeracaoBaseline.push(this.criarOrdemServico(SprintAnterior, FunctionsUtil.removeAcentos("GERACAO BASELINE-" + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " - "), dataBaselineString, dataAtual));
            }
            if (dataInicial.getDay() == diaAuditoriaGC) {
              ordemServico = this.criarOrdemServico(SprintAnterior, FunctionsUtil.removeAcentos("AUDITORIA DE GC - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " - "), dataBaselineString, dataAtual);
              arrayAuditoriaGC.push(ordemServico);
            }
            if (dataInicial.getDay() == diaAuditoriaGQA) {
              arrayAuditoriaGQA.push(this.criarOrdemServico(SprintAnterior, FunctionsUtil.removeAcentos("AUDITORIA DE GQA - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAnterior + " -"), dataBaselineString, dataAtual));
            }
          }
        }
      }
      dataInicial.setDate(dataInicial.getDate() + 1);
    }
    dataFinal.setDate(dataFinal.getDate() + 7);
    dataBaselineString = DateField.dateToString(new Date(datasBaseline[datasBaseline.length - 1]), this.FORMATO_DATA_DDMMYYYY_BARRA);
    dataBaselineString = DateField.dateToString(new Date(datasBaseline[datasBaseline.length - 1]), this.FORMATO_DATA_DDMMYYYY_BARRA);

    while (FunctionsUtil.diasDeDiferenca(new Date(dataInicial), new Date(dataFinal)) >= 0) {
      dataAtual = (DateField.dateToString(new Date(dataInicial), this.FORMATO_DATA_DDMMYYYY_BARRA));     
      
      if (dataInicial.getDay() == diaRetrospectiva) {
        arrayRetrospectiva.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("RETROSPECTIVA - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAtual + " - "), dataBaselineString, dataAtual));
        arrayAlteracaoTicket.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("ALTERACAO TICKET-" + this.projeto.milestoneAtivo + " - BASELINE " + baselineAtual + " - "), dataBaselineString, dataAtual));
      }
      if (dataInicial.getDay() == diaReview) {
        arrayReview.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("REVIEW - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAtual + " - " + dataAtual), dataBaselineString));
      }
      if (dataInicial.getDay() == diaGeracaoBaseline && !baselinesCriadas) {
        arrayGeracaoBaseline.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("GERACAO BASELINE-" + this.projeto.milestoneAtivo + " - BASELINE " + baselineAtual + " - "), dataBaselineString, dataAtual));
      }
      if (dataInicial.getDay() == diaAuditoriaGC) {
        let os: OrdemServico = this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("AUDITORIA DE GC - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAtual + " - "), dataBaselineString, dataAtual);
        arrayAuditoriaGC.push(os);
      }
      if (dataInicial.getDay() == diaAuditoriaGQA) {
        arrayAuditoriaGQA.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("AUDITORIA DE GQA - " + this.projeto.milestoneAtivo + " - BASELINE " + baselineAtual + " -"), dataBaselineString, dataAtual));
      }
      if (dataInicial.getDay() == diaEncerramento) {
        arrayEncerramentoProjeto.push(this.criarOrdemServico(SprintAtual, FunctionsUtil.removeAcentos("ENCERRAMENTO DO PROJETO - " + this.projeto.milestoneAtivo + " - " + dataAtual), dataBaselineString));
      }
      dataInicial.setDate(dataInicial.getDate() + 1);
    }
    this.criarArrayOrdemServico(arraySP12);
    this.criarArrayOrdemServico(arrayRetrospectiva);
    this.criarArrayOrdemServico(arrayReview);
    this.criarArrayOrdemServico(arrayReuniaoMensal);
    this.criarArrayOrdemServico(arrayEncerramentoProjeto);
    this.criarArrayOrdemServico(arrayAuditoriaGC);
    this.criarArrayOrdemServico(arrayAuditoriaGQA);
    this.criarArrayOrdemServico(arrayGeracaoBaseline);
    this.criarArrayOrdemServico(arrayAlteracaoTicket);
    this.verificarOSAbertas();
  }

  private criarArrayOrdemServico(arrayOrdemServico: any[]) {
    arrayOrdemServico.forEach(itens => {
      this.arrayOrdensServico.push(itens);
    });
  }

  private criarOrdemServico(sprint: number, descricao: string, dataVersao: string, descricao2: string = ""): OrdemServico {
    console.log('sprint', sprint);
    console.log('descricao123', descricao);
    console.log('dataVersao', dataVersao);
    console.log('descricao23', descricao2);

    let descricaoFormatada = descricao;
    let descricao2Formatada = descricao2;
    if (descricao2.length <= 0) {
      let ano = descricao.substring(descricao.length - 10)
      ano = ano.split("/")[2].substring(2, 4)
      descricaoFormatada = descricao.substring(0, descricao.length - 4) + ano
    } else {
      let descricao2Ano = descricao2.split("/")[2].substring(2, 4)
      descricao2Formatada = descricao2.substring(0, descricao2.length - 4) + descricao2Ano;
    }

    console.log('descricaoFormatada ',descricaoFormatada);
    console.log('descricao2Formatada ',descricao2, descricao2Formatada);


    let ordemServico: OrdemServico = new OrdemServico();
    let suptec: Suptec = new Suptec();
    suptec.integraComTrac = "S";
    suptec.codcli = 10104;
    suptec.contato = this.usuario.login.toUpperCase();
    suptec.usuaber = this.usuario.login.toUpperCase().substr(0, 10);
    suptec.descricaoOS = descricaoFormatada.toUpperCase() + "\n" + descricao2Formatada.toUpperCase();
    suptec.descricao1 = descricaoFormatada.substring(0, 70).toUpperCase();
    suptec.descricao2 = descricao2Formatada.toUpperCase();
    suptec.codsitant = 6;
    suptec.dataversao = dataVersao;
    suptec.codprodsg = this.projeto.codProdPadrao;
    suptec.modulatend = this.projeto.codModuloPadrao;
    suptec.prioridade = this.projeto.prioridade;
    suptec.codcat = this.projeto.codCategoriaPadrao;
    let agora: Date = new Date();
    suptec.data = DateField.dateToString(new Date(agora), this.FORMATO_DATA_YYYYMMDD_BARRA);

    // Colocar 0 se for menos que 10
    suptec.hora = (agora.getHours() > 9 ? agora.getHours() : "0" + (agora.getHours())) + ":" + (agora.getMinutes() > 9 ? agora.getMinutes() : "0" + (agora.getMinutes()));
    agora = new Date("");

    let protec: Protec = new Protec();
    protec.tecnico = Number(this.projeto.codTecnico);
    protec.codsit = 6;
    protec.codcat = this.projeto.codCategoriaPadrao;

    let ticket: Ticket = new Ticket();
    if (ordemServico.id) {
      ticket.id = ordemServico.id;
    } else {
      ticket.id = 0;
    }

    ticket.type = Ticket.TIPO_ATA;
    ticket.owner = this.projeto.nomeTecnico;
    ticket.reporter = this.usuario.login;
    ticket.component = this.projeto.componentPadrao;
    ticket.milestone = this.projeto.milestoneAtivo;
    ticket.version = dataVersao;
    ticket.status = Ticket.STATUS_NEW;
    ticket.summary = descricaoFormatada.toUpperCase() + descricao2Formatada.toUpperCase();
    ticket.description = "Considerar a descricao do ticket.";
    ticket.keywords = "10104 - GERAL";

    if ((descricao.indexOf("ALTERACAO TICKET") >= 0) ||
      (descricao.indexOf("REVIEW") >= 0) ||
      (descricao.indexOf("RETROSPECTIVA") >= 0) ||
      (descricao.indexOf("REUNIAO SEMANAL") >= 0) ||
      (descricao.indexOf("SP1/2") >= 0)) {
      ticket.sprint = sprint;
    }

    console.log('ticket.summary', ticket.summary);
    

    ordemServico.descricaoOS = descricaoFormatada.toUpperCase() + descricao2Formatada.toUpperCase();
    ordemServico.tipoAtendimento = TipoAtendimento.VALOR_NENHUM.toString();
    ordemServico.ticket = ticket;
    ordemServico.suptec = suptec;
    ordemServico.protec = protec;
    ordemServico.usuarioLogado = this.usuario.id;
    let descricaoCompleta = StringUtil.trim(descricao.toUpperCase() + descricao2.toUpperCase())
    ordemServico.data = descricaoCompleta.substring(descricaoCompleta.length - 10, descricaoCompleta.length);

    return ordemServico;
  }

  private async verificarOSAbertas() {
    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.TICKET_TIPO, 'Ata'));
    filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, this.projeto.milestoneAtivo));

    try {
      let res = await this._ticketService.listar(filtros);
      this.tickets = res.data.body;
      this.onResultVerificarOSAbertas();
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message)
    }
  }

  private onResultVerificarOSAbertas() {
    if (this.tickets.length > 0) {
      this._alertService.question(`Atenção`, `O.S Já aberta para o milestone ${this.projeto.milestoneAtivo}, deseja continuar?`, () => this.abrirTelaListagemOSProjeto());
    } else {
      this.abrirTelaListagemOSProjeto();
    }
  }

  private abrirTelaListagemOSProjeto() {

    console.log('this.projeto', this.projeto);
    console.log(' this.arrayOrdensServico', this.arrayOrdensServico);
    

    this.telaListagemAbrirOsProjeto.open(this.projeto, this.arrayOrdensServico)
    this.arrayOrdensServico = new Array();
    this.closed()
  }

  private isFeriado(data: Date): Boolean {
    let dataConvertida: string = DateField.dateToString(new Date(data), this.FORMATO_DATA_DDMMYYYY_BARRA);
    for (let i: number = 0; i < this.feriados.length; i++) {
      if (dataConvertida == this.feriados[i].data) {
        return true;
      }
    }
    return false;
  }

  closed() {
    this.selectEquipes = [];
    this.projetos = [];
    this.selectedEquipe = "";
    this.selectedProjeto = "";
    this.modal.hide()
  }
}
