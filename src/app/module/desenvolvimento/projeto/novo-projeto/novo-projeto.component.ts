import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Component, HostListener} from '@angular/core';
import { TracService } from 'src/app/service/web/trac.service';
import { Projeto } from 'src/app/model/web/projeto';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { VersaoAtiva } from 'src/app/model/web/versao-ativa';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { PriorizacaoService } from 'src/app/service/web/priorizacao.service';
import { ProatpService } from 'src/app/service/sgps/proatp.service';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { AgendamentoGeralDesenvolvimentoService } from 'src/app/service/web/agendamento-geral-desenvolvimento.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { FiltroConst } from 'src/app/const/filtro-const';
import { ModatpService } from 'src/app/service/sgps/modatp.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-novo-projeto',
  templateUrl: './novo-projeto.component.html',
  styleUrls: ['./novo-projeto.component.scss']
})
export class NovoProjetoComponent{
  formulario!: FormGroup;

  title: string = "";

  _versoes = new Array<any>;
  _milestone = new Array<any>;
  _milestoneOptions = new Array<any>;
  _tecnico = new Array<any>;
  _tecnicoOptions = new Array<any>;
  _produto = new Array<any>;
  _produtoOption = new Array<any>;
  _categoria = new Array<any>;
  _categoriaOption = new Array<any>;
  _equipe = new Array<any>;
  _equipeOption = new Array<any>;
  _modulo = new Array<any>;
  _moduloOption = new Array<any>;
  arrayApontamentosDoPeriodo = new Array<any>;
  _versoesAtivas = new Array<any>();
  _sla = new Array<any>;
  _slaOption = new Array<any>;
  _auditorGC = new Array<any>;
  _auditorGCOptions = new Array<any>;
  _auditorDD = new Array<any>;
  _auditorDDOptions = new Array<any>;

  codModulo: number = 0;
  codSla: number = 0;
  idProjeto: number = 0;

  copiarProjeto: Boolean = false;
  btnSalvarEditar: boolean = true;
  apenasVisualizar = false;
  checkVersao: boolean = false;
  visible: boolean = false;

  dtInicioProjSemAlteracao: Date = new Date();
  dtFimProjSemAlteracao: Date = new Date();

  projeto: Projeto = new Projeto();
  versaoAtiva: VersaoAtiva = new VersaoAtiva();
  cardName: string = "novo-projeto"

  _diasDaSemana: Array<any> = [{ data: "Dom", label: "Domingo" }, { data: "Seg", label: "Segunda-Feira" }, { data: "Ter", label: "Terça-Feira" }, { data: "Qua", label: "Quarta-Feira" }, { data: "Qui", label: "Quinta-Feira" }, { data: "Sex", label: "Sexta-Feira" }, { data: "Sab", label: "Sábado" }];

  constructor(private _tracService: TracService,
    private _usuarioService: UsuarioService,
    private _proatpService: ProatpService,
    private _listarSGPSService: ListarSGPSService,
    private _equipeService: EquipeService,
    private _moduloService: ModatpService,
    private _alertService: AlertService,
    private _agendamentoGeralDesenvolvimentoService: AgendamentoGeralDesenvolvimentoService,
    private _projetoService: ProjetoService,
    private _notificationService: NotificationService,
    private _priorizacaoService: PriorizacaoService,
    private _cardManagerService: CardmanagerService) {
    this.carregarFormulario();
  }

  open(){
    this.visible = true;
    this.title = "Novo Projeto";
    this.listarMilestones();
    this.listarUsuario();
    this.listarProdutos();
    this.listarCategorias();
    this.listarEquipes();
    this.listarVersoesAtivas();
    this.dtInicioProjSemAlteracao = new Date;
    this.dtFimProjSemAlteracao = new Date;
  }

  novoProjeto(){
    this.title = "Novo Projeto";
    this.formulario.enable();
    this.carregarFormulario();
    this.listarMilestones();
    this.listarUsuario();
    this.listarProdutos();
    this.listarCategorias();
    this.listarEquipes();
    this.listarVersoesAtivas();
    this.dtInicioProjSemAlteracao = new Date;
    this.dtFimProjSemAlteracao = new Date;
  }

  onClose() {
    this.carregarFormulario();
    this.apenasVisualizar = false;

    this.visible = false;
    this._cardManagerService.removeCard(this.cardName);
  }

  async listarVersoesAtivas() {

    try {
      let res = await this._tracService.listarVersionTrac();
      this._versoes = Object.assign(new Array(), res.data.body);

      if (this.projeto.versoesAtivas != null) {
        for (let i = 0; i < this.projeto.versoesAtivas.length; i++) {
          for (let obj of this._versoes) {
            if (obj.name == this.projeto.versoesAtivas[i].nameVersionTrac) {
              obj['check'] = true;
              break;
            }
          }
        }
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarMilestones() {
    try {
      let res = await this._tracService.listarMilestone(new Array(FiltroConst.MILESTONE_COMPLETED, "0"));
      if (res != null) {
        this._milestoneOptions = res.data.body.map((milestone: any) => new Option(`${milestone.name}`, milestone.name));
        this._milestone = Object.assign(new Array, res.data.body);
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarUsuario() {
    let filtros: Array<any> = new Array();
    let filtro: Filtro;
    try {
      filtro = new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N")
      filtros.push(filtro);
      let res = await this._usuarioService.listar(filtros);
      if (res != null) {
        this._tecnico = Object.assign(new Array(), res.data.body);
        this._tecnicoOptions = this._tecnico.map(tecnico => new Option(`${tecnico.tabven.codigo} - ${tecnico.tabven.nome}`, tecnico.fkIdVendedor))
        this._auditorGC = Object.assign(new Array(), res.data.body);
        this._auditorGCOptions = this._tecnico.map(tecnico => new Option(`${tecnico.tabven.codigo} - ${tecnico.tabven.nome}`, tecnico.id))
        this._auditorDD = Object.assign(new Array(), res.data.body);
        this._auditorDDOptions = this._tecnico.map(tecnico => new Option(`${tecnico.tabven.codigo} - ${tecnico.tabven.nome}`, tecnico.id))
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarProdutos() {
    try {
      let res = await this._proatpService.listar(new Array);
      if (res != null) {
        this._produto = Object.assign(new Array, res.data.body);
        this._produtoOption = this._produto.map(produto => new Option(`${produto.codigo} - ${produto.descricao}`, produto.codigo))
      }
      this.listarModulo();
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarCategorias() {
    try {
      let res = await this._listarSGPSService.listar_categorias();
      if (res != null) {
        let _categoria = Object.assign(new Array, res.data.body);
        this._categoria = _categoria["DADOS"];
        this._categoriaOption = this._categoria.map(categoria => new Option(`${categoria.codigo} - ${categoria.descricao}`, categoria.codigo))
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarEquipes() {
    try {
      let res = await this._equipeService.listar(new Array);
      if (res != null) {
        this._equipe = Object.assign(new Array, res.data.body);
        this._equipeOption = this._equipe.map(equipe => new Option(`${equipe.descricao}`, equipe.id))
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarModulo() {
    let formulario = this.formulario.value;
    let filtros: Array<any> = new Array();
    let filtro: Filtro;

    try {
      if (formulario.produto != "") {
        filtro = new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, formulario.produto.toString());
        filtros.push(filtro);
        let res = await this._moduloService.listar(filtros);
        this.onResultListarModuloProduto(res);

      } else {
        let res = await this._moduloService.listar(new Array);
        this.onResultListarModuloProduto(res);
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  onResultListarModuloProduto(res: any) {
    let modulo = this.formulario.controls['modulo'].value;

    if (res != null) {
      this._modulo = Object.assign(res.data.body);
      this._moduloOption = this._modulo.map(modulo => new Option(`${modulo.codigo} - ${modulo.descricao}`,modulo.codigo))
    }
    if (modulo != "") {
      this.formulario.controls['modulo'].setValue(this.codModulo.toString());
    }
  }

  popularCampos() {
    if (this.copiarProjeto) {
      this.projeto.id = 0;
    }
      this.formulario.controls['urlItensConsiguracao'].setValue(this.projeto.urlItensConfiguracao);

      this.formulario.controls['dtInicioPrejeto'].setValue(this.projeto.dtInicioProj);
      this.formulario.controls['dtFimProjeto'].setValue(this.projeto.dtFimProj);

      this.dtFimProjSemAlteracao = new Date(this.projeto.dtFimProj);
      this.dtInicioProjSemAlteracao = new Date(this.projeto.dtInicioProj);

      this.formulario.controls['milestone'].setValue(this.projeto.milestoneAtivo);

      this.formulario.controls['pontosProjeto'].setValue(this.projeto.pontosProjeto);
      this.formulario.controls['pontosSprint1'].setValue(this.projeto.pontosSprint1);
      this.formulario.controls['pontosSprint2'].setValue(this.projeto.pontosSprint2);
      this.formulario.controls['pontosSprint3'].setValue(this.projeto.pontosSprint3);
      this.formulario.controls['pontosSprint4'].setValue(this.projeto.pontosSprint4);

      this.formulario.controls['equipeReuniaoMes'].setValue(this.projeto.equipeReuniaoMensal);
      this.formulario.controls['contato'].setValue(this.projeto.contato);
      this.formulario.controls['rbgQtdeBaseline'].setValue(this.projeto.qtdeBaseline);
      this.formulario.controls['metaProdutividade'].setValue(this.projeto.metaProdutividade);
      this.formulario.controls['metaProdutividade'].setValue(this.projeto.metaProdutividade);
      this.formulario.controls['metaProdutividadeLI'].setValue(this.projeto.metaProdutividadeLI * 100);
      this.formulario.controls['metaProdutividadeLS'].setValue(this.projeto.metaProdutividadeLS * 100);
      this.formulario.controls['metaProdutividadeLS2'].setValue(this.projeto.metaProdutividadeLS2 * 100);

      this.formulario.controls['metaBug'].setValue(this.projeto.metaReducaoBugs);
      this.formulario.controls['metaBugLI'].setValue(this.projeto.metaReducaoBugsLI * 100);
      this.formulario.controls['metaBugLI2'].setValue(this.projeto.metaReducaoBugsLI2 * 100);
      this.formulario.controls['metaBugLS'].setValue(this.projeto.metaReducaoBugsLS * 100);

      this.formulario.controls['metaNC'].setValue(this.projeto.metaReducaoNc);
      this.formulario.controls['metaNCLI'].setValue(this.projeto.metaReducaoNcLI * 100);

      this.formulario.controls['metaOSPLS'].setValue(this.projeto.metaOSPLS);
      this.formulario.controls['metaOSP'].setValue(this.projeto.metaOSP);
      this.formulario.controls['metaOSPLI'].setValue(this.projeto.metaOSPLI);

      this.formulario.controls['tecnico'].setValue(this.projeto.codTecnico.toString());
      this.formulario.controls['produto'].setValue(this.projeto.codProdPadrao.toString());
      this.formulario.controls['diaPlanejamento'].setValue(this.projeto.diaPlanejamento);
      this.formulario.controls['diaEncerramento'].setValue(this.projeto.diaEncerramento);
      this.formulario.controls['diaBaseline'].setValue(this.projeto.diaBaseline);
      this.formulario.controls['diaGeracaoBaseline'].setValue(this.projeto.diaGeracaoBaseline);
      this.formulario.controls['diaAuditoriaGC'].setValue(this.projeto.diaAuditoriaGC);
      this.formulario.controls['diaAuditoriaGQA'].setValue(this.projeto.diaAuditoriaGQA);
      this.formulario.controls['diaRetrospectiva'].setValue(this.projeto.diaRetrospectiva);
      this.formulario.controls['diaReuniaoMensal'].setValue(this.projeto.diaReuniaoMensal);
      this.formulario.controls['diaSP1'].setValue(this.projeto.diaSp1);
      this.formulario.controls['diaReview'].setValue(this.projeto.diaReview);
      this.formulario.controls['equipe'].setValue(this.projeto.fkIdWebEquipe.toString());
      this.formulario.controls['auditorGC'].setValue(this.projeto.fkIdUsuarioAuditorGC.toString());
      this.formulario.controls['auditorDD'].setValue(this.projeto.fkIdUsuarioAuditorDD.toString());
      this.formulario.controls['modulo'].setValue(this.projeto.codModuloPadrao);
      this.formulario.controls['categoria'].setValue(this.projeto.codCategoriaPadrao.toString());

      this.formulario.controls['cmbTecnicoSizing'].setValue(this.projeto.codTecnicoSizing.toString());
      this.formulario.controls['cmbTecnicoBacklog'].setValue(this.projeto.codTecnicoBacklog.toString());
      this.formulario.controls['cmbTecnicoPrevr'].setValue(this.projeto.codTecnicoPrevr.toString());
      this.formulario.controls['cmbTecnicoBacklogPontuado'].setValue(this.projeto.codTecnicoBacklogPontuado.toString());

      this.codSla = this.projeto.prioridade;
      this.copiarProjeto = false;
      this.codModulo = this.projeto.codModuloPadrao;

      this._categoria.forEach(categoria => {
        if (categoria.descricao == this.projeto.componentPadrao) {
          this.formulario.controls['categoria'].setValue(categoria.codigo);
        }
      });

      this._sla.forEach(sla => {
        if (sla.id == this.projeto.prioridade) {
          this.formulario.controls['sla'].setValue(sla.id);
        }
      });

      if (this.projeto.versoesAtivas != null) {
        for (let i = 0; i < this.projeto.versoesAtivas.length; i++) {
          for (let obj of this._versoes) {
            if (obj.name == this.projeto.versoesAtivas[i].nameVersionTrac) {
              obj['check'] = true;
              break;
            }
          }
        }
      }
  }

  dataTransformeMysql(data: string): String {
    let dataTransformada = data.split('-');
    return dataTransformada[2] + '/' + dataTransformada[1] + '/' + dataTransformada[0];

  }
  dataTransformeInput(data: string): String {
    let dataTransformada = data.split('/');
    return dataTransformada[2] + '-' + dataTransformada[1] + '-' + dataTransformada[0];

  }

  async validarCampos() {
    let formulario = this.formulario.value;

    if (formulario.milestone == '' || formulario.milestone == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Milestone é campo Obrigatório.");
      return;

    } else if (formulario.urlItensConsiguracao == '' || formulario.urlItensConsiguracao == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "URL do escopo do projeto é campo obrigatório.");
      return;

    } else if (formulario.dtInicioPrejeto == '' || formulario.dtInicioPrejeto == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Data inicial do projeto é campo obrigatório.");
      return;

    } else if (formulario.dtFimProjeto == '' || formulario.dtFimProjeto == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Data final do projeto é campo obrigatório.");
      return;

    } else if (formulario.tecnico == '' || formulario.tecnico == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Técnico é campo Obrigatório.");
      return;

    } else if (formulario.contato == '' || formulario.contato == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Contato é campo obrigatório.");
      return;

    } else if (formulario.produto == '' || formulario.produto == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Produto é campo Obrigatório.");
      return;

    } else if (formulario.categoria == '' || formulario.categoria == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Categoria é campo Obrigatório.");
      return;

    } else if (formulario.rbgQtdeBaseline == '' || formulario.rbgQtdeBaseline == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Quantidade de Baselines é campo obrigatório.");
      return;

    } else if (formulario.modulo == '' || formulario.modulo == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Modulo é um campo Obrigatório.");
      return;

    } else if (formulario.diaPlanejamento == '' || formulario.diaPlanejamento == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia do Planejamento.");
      return;

    } else if (formulario.diaBaseline == '' || formulario.diaBaseline == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia da Baseline.");
      return;

    } else if (formulario.diaGeracaoBaseline == '' || formulario.diaGeracaoBaseline == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia da Geração da Baseline.");
      return;

    } else if (formulario.diaReuniaoMensal == '' || formulario.diaReuniaoMensal == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia da Reuniã.o");
      return;

    } else if (formulario.diaEncerramento == '' || formulario.diaEncerramento == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia do Encerramento.");
      return;

    } else if (formulario.diaAuditoriaGC == '' || formulario.diaAuditoriaGC == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia da Auditoria de GC.");
      return;

    } else if (formulario.diaAuditoriaGQA == '' || formulario.diaAuditoriaGQA == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia da Auditoria de GQA.");
      return;

    } else if (formulario.diaSP1 == '' || formulario.diaSP1 == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia da SP1.");
      return;

    } else if (formulario.diaRetrospectiva == '' || formulario.diaRetrospectiva == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia da Retrospectiva.");
      return;

    } else if (formulario.diaReview == '' || formulario.diaReview == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Selecione o dia da Review.");
      return;

    } else if (formulario.equipe == '' || formulario.equipe == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Equipe é campo Obrigatório.");
      return;

    } else if (formulario.auditorDD == '' || formulario.auditorDD == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Auditor DD é campo Obrigatório.");
      return;

    } else if (formulario.auditorGC == '' || formulario.auditorGC == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Auditor GC é campo Obrigatório.");
      return;

    } else if (formulario.cmbTecnicoSizing == '' || formulario.cmbTecnicoSizing == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Técnico Sizing é campo Obrigatório");
      return;

    } else if (formulario.cmbTecnicoBacklog == '' || formulario.cmbTecnicoBacklog == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Técnico Backlog é campo Obrigatório");
      return;

    } else if (formulario.cmbTecnicoPrevr == '' || formulario.cmbTecnicoPrevr == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Técnico PRE-VR é campo Obrigatório");
      return;

    }else if (formulario.cmbTecnicoBacklogPontuado == '' || formulario.cmbTecnicoBacklogPontuado == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Técnico Backlog Pontuado é campo Obrigatório");
      return;

    }else if (formulario.metaOSPLS == '' || formulario.metaOSPLS == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Meta OS pontuada limite superior é obrigatorio");
      return;

    }else if (formulario.metaOSP == '' || formulario.metaOSP == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Meta OS pontuada é obrigatorio");
      return;

    }else if (formulario.metaOSPLI == '' || formulario.metaOSPLI == null) {
      await this._alertService.message(NotificationConst.TITLE_WARNING, "Meta OS pontuada limite inferior é obrigatorio");
      return;

    }

    this.validarParaSalvar()
  }

  async validarParaSalvar() {
    let formulario = this.formulario.value;

    if (new Date(formulario.dtFimProjeto).getTime() - new Date(formulario.dtInicioPrejeto).getTime() > (30 * 1000 * 60 * 60 * 24)) {
      await this._alertService.message("Atenção!", "O projeto possui mais do que 30 dias")
      return;
    }

    if ((new Date(formulario.dtInicioPrejeto).getTime() != this.dtInicioProjSemAlteracao.getTime() || new Date(formulario.dtFimProjeto).getTime() != this.dtFimProjSemAlteracao.getTime())) {

      let apontamentoDiaDeString: string = formulario.dtInicioPrejeto;
      let apontamentoDiaAteString: string = formulario.dtFimProjeto;
      let apontamentoIdProjetoString = "";

      if (this.projeto.id != null) {
        apontamentoIdProjetoString = this.projeto.id.toString();
      } else {
        apontamentoIdProjetoString = "";
      }

      let filtroDataDe: Filtro = new Filtro(FiltroConst.APONTAMENTO_DIA_DE, apontamentoDiaDeString.toString());
      let filtroDataAte: Filtro = new Filtro(FiltroConst.APONTAMENTO_DIA_ATE, apontamentoDiaAteString.toString());
      let filtroProjeto: Filtro = new Filtro(FiltroConst.APONTAMENTO_ID_PROJETO, apontamentoIdProjetoString);
      let filtroStatus: Filtro = new Filtro(FiltroConst.APONTAMENTO_TIPO, AgendamentoGeral.REALIZADO);

      let filtros: Array<any> = new Array();
      filtros.push(filtroDataDe);
      filtros.push(filtroDataAte);
      filtros.push(filtroProjeto);
      filtros.push(filtroStatus);

      try {
        let res = await this._agendamentoGeralDesenvolvimentoService.listar(filtros);
        this.arrayApontamentosDoPeriodo = Object.assign(new Array(), res.data.body);
        if (this.arrayApontamentosDoPeriodo.length > 0) {
          await this._alertService.questionYesNo("Confirmação", "Projeto com apontamentos ja lançado, deseja excluir os apontamentos?", this.confirmacaoParaExcluirApontamentos(), this)
        } else {
          this.salvar();
        }
      } catch (e: any) {
        console.error(e);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

      }

    } else {
      this.salvar();
    }
  }

  confirmacaoParaExcluirApontamentos() {
    let _idApontamentoParaExcluir: Array<any> = new Array<any>();

    this.arrayApontamentosDoPeriodo.forEach(apontamentoExistente => {
      _idApontamentoParaExcluir.push(apontamentoExistente.id);
    });

    try {
      this._agendamentoGeralDesenvolvimentoService.excluirLista(_idApontamentoParaExcluir);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }

    this.salvar();
  }

  async salvar() {
    this._versoesAtivas = new Array<any>();
    let formulario = this.formulario.value;

    this._versoes.forEach(versao => {
      if(versao.check){
        this.versaoAtiva = new VersaoAtiva();
        this.versaoAtiva.nameVersionTrac = versao.name;
        this._versoesAtivas.push(this.versaoAtiva);
      }
    })

    this.projeto.versoesAtivas = this._versoesAtivas;
    this.projeto.milestoneAtivo = formulario.milestone;
    this.projeto.urlItensConfiguracao = formulario.urlItensConsiguracao;
    this.projeto.dtInicioProj = formulario.dtInicioPrejeto.toString();
    this.projeto.dtFimProj = formulario.dtFimProjeto.toString();
    this.projeto.qtdeBaseline = formulario.rbgQtdeBaseline.toString();


    this.projeto.codCategoriaPadrao = formulario.categoria;
    //Sla
    let sla = this._sla.find(sla => sla.id == formulario.sla);
    this.projeto.prioridade = sla.id;
    this.projeto.descricaoPrioridade = sla.tipo;
    this.projeto.codModuloPadrao = formulario.modulo;


    this.projeto.codTecnico = formulario.tecnico;
    this.projeto.contato = formulario.contato;
    this.projeto.codProdPadrao = formulario.produto;

    this._categoria.forEach(categoria => {
      if (categoria.codigo == formulario.categoria) {
        this.projeto.componentPadrao = categoria.descricao;
      }
    });

    this.projeto.equipeReuniaoMensal = formulario.equipeReuniaoMes;
    this.projeto.diaPlanejamento = formulario.diaPlanejamento;
    this.projeto.diaEncerramento = formulario.diaEncerramento;
    this.projeto.diaBaseline = formulario.diaBaseline;
    this.projeto.diaGeracaoBaseline = formulario.diaGeracaoBaseline;
    this.projeto.diaAuditoriaGC = formulario.diaAuditoriaGC;
    this.projeto.diaAuditoriaGQA = formulario.diaAuditoriaGQA;
    this.projeto.diaRetrospectiva = formulario.diaRetrospectiva;
    this.projeto.diaReuniaoMensal = formulario.diaReuniaoMensal;
    this.projeto.diaSp1 = formulario.diaSP1;
    this.projeto.diaReview = formulario.diaReview;

    this.projeto.fkIdWebEquipe = formulario.equipe;

    this.projeto.metaProdutividade = formulario.metaProdutividade;
    this.projeto.metaProdutividadeLI = formulario.metaProdutividadeLI / 100;
    this.projeto.metaProdutividadeLS = formulario.metaProdutividadeLS / 100;
    this.projeto.metaProdutividadeLS2 = formulario.metaProdutividadeLS2 / 100;

    this.projeto.metaReducaoBugs = formulario.metaBug;
    this.projeto.metaReducaoBugsLI = formulario.metaBugLI / 100;
    this.projeto.metaReducaoBugsLI2 = formulario.metaBugLI2 / 100;
    this.projeto.metaReducaoBugsLS = formulario.metaBugLS / 100;

    this.projeto.metaReducaoNc = formulario.metaNC;
    this.projeto.metaReducaoNcLI = formulario.metaNCLI / 100;

    this.projeto.pontosProjeto = formulario.pontosProjeto;
    this.projeto.pontosSprint1 = formulario.pontosSprint1;
    this.projeto.pontosSprint2 = formulario.pontosSprint2;
    this.projeto.pontosSprint3 = formulario.pontosSprint3;
    this.projeto.pontosSprint4 = formulario.pontosSprint4;

    this.projeto.fkIdUsuarioAuditorGC = formulario.auditorGC;
    this.projeto.fkIdUsuarioAuditorDD = formulario.auditorDD;

    this.projeto.metaOSPLS = formulario.metaOSPLS;
		this.projeto.metaOSP = formulario.metaOSP;
		this.projeto.metaOSPLI = formulario.metaOSPLI;

    this.projeto.codTecnicoBacklog = formulario.cmbTecnicoBacklog;
    this.projeto.codTecnicoBacklogPontuado = formulario.cmbTecnicoBacklogPontuado;
    this.projeto.codTecnicoPrevr = formulario.cmbTecnicoPrevr;
    this.projeto.codTecnicoSizing = formulario.cmbTecnicoSizing;


    try {
      let res = await this._projetoService.salvar(this.projeto);
      if (res != null) {
        await this._alertService.message(NotificationConst.TITLE_SUCCESS, "Projeto salvo com sucesso!");
        this.onClose();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarSla() {
    let formulario = this.formulario.value;
    let filtro: Filtro;
    let filtros: Array<any> = new Array();
    try {
      if (formulario.categoria != "") {
        filtro = new Filtro(FiltroConst.PRIORIZACAO_CATEGORIA, formulario.categoria);
        filtros.push(filtro);
        let res = await this._priorizacaoService.listar(filtros);
        this.onResultListarSla(res);
      } else {
        let res = await this._priorizacaoService.listar(new Array);
        this.onResultListarSla(res);
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  onResultListarSla(res: any) {
    if (res != null) {
      this._sla = Object.assign(new Array, res.data.body)
      this._slaOption = this._sla.map(sla => new Option(`${sla.tipo}`,sla.id))
    }
    if (this.codSla >= 0) {
      this.formulario.controls['sla'].setValue(this.codSla.toString())
    }
  }

  //-----------

  cancelar(){
    this.carregarFormulario();
  }

  carregarFormulario() {
    let dataAtual = (new Date().getFullYear() + "-" + ((new Date().getMonth() + 1) > 9 ? new Date().getMonth() + 1 : "0" + (new Date().getMonth() + 1)) + "-" + (new Date().getDate() > 9 ? new Date().getDate() : "0" + new Date().getDate())).toString();

    this.formulario = new FormGroup({
      milestone: new FormControl('', Validators.required),
      dtInicioPrejeto: new FormControl(dataAtual, Validators.required),
      dtFimProjeto: new FormControl(dataAtual, Validators.required),
      tecnico: new FormControl('', Validators.required),
      produto: new FormControl('', Validators.required),
      categoria: new FormControl('', Validators.required),
      equipeReuniaoMes: new FormControl('', Validators.required),

      //-----

      urlItensConsiguracao: new FormControl('', Validators.required),
      rbgQtdeBaseline: new FormControl('', Validators.required),
      contato: new FormControl('', Validators.required),
      modulo: new FormControl('', Validators.required),
      sla: new FormControl('', Validators.required),
      equipe: new FormControl('', Validators.required),

      //----

      metaProdutividadeLS2: new FormControl('', Validators.required),
      metaProdutividadeLS: new FormControl('', Validators.required),
      metaProdutividade: new FormControl('', Validators.required),
      metaProdutividadeLI: new FormControl('', Validators.required),
      metaNC: new FormControl('', Validators.required),

      //---

      metaBugLS: new FormControl('', Validators.required),
      metaBug: new FormControl('', Validators.required),
      metaBugLI: new FormControl('', Validators.required),
      metaBugLI2: new FormControl('', Validators.required),
      metaNCLI: new FormControl('', Validators.required),

      //----

      pontosProjeto: new FormControl('', Validators.required),
      pontosSprint1: new FormControl('', Validators.required),
      pontosSprint2: new FormControl('', Validators.required),

      //---

      pontosSprint3: new FormControl('', Validators.required),
      pontosSprint4: new FormControl('', Validators.required),

      //--

      auditorDD: new FormControl('', Validators.required),
      auditorGC: new FormControl('', Validators.required),

      //---

      diaPlanejamento: new FormControl('', Validators.required),
      diaEncerramento: new FormControl('', Validators.required),
      diaGeracaoBaseline: new FormControl('', Validators.required),
      diaAuditoriaGQA: new FormControl('', Validators.required),
      diaRetrospectiva: new FormControl('', Validators.required),

      //---

      diaBaseline: new FormControl('', Validators.required),
      diaSP1: new FormControl('', Validators.required),
      diaReview: new FormControl('', Validators.required),
      diaAuditoriaGC: new FormControl('', Validators.required),
      diaReuniaoMensal: new FormControl('', Validators.required),

      //---

      cmbTecnicoBacklog: new FormControl('', Validators.required),
      cmbTecnicoBacklogPontuado: new FormControl('', Validators.required),
      cmbTecnicoPrevr: new FormControl('', Validators.required),
      cmbTecnicoSizing: new FormControl('', Validators.required),

      metaOSPLS: new FormControl('', Validators.required),
      metaOSP: new FormControl('', Validators.required),
      metaOSPLI: new FormControl('', Validators.required),


    })

    this._versoes = new Array();
  }

  async alterarRegistro(id: number) {
    this.carregarFormulario();
    this.idProjeto = id;

    this.listarVersoesAtivas();
    if (this.apenasVisualizar) {
      this.formulario.disable();

      this.btnSalvarEditar = false;

      this.localizar(id)
    } else {
      this.btnSalvarEditar = true;
      this.editar();
    }
    // this.card.show();

  }

  editar() {
    this.btnSalvarEditar = true; // true = btnEditar escondido e btnSalvar visivel

    this.apenasVisualizar = false;
    this.formulario.enable()
    this.localizar(this.idProjeto)
  }

  async localizar(id: number, copiar: Boolean = false) {
    this.copiarProjeto = copiar;
    this.title = "Editar Projeto";

    try {
      let res = await this._projetoService.localizar(id);
      if (res != null) {
        let milestoneExiste: Boolean = false;
        this.projeto = Object.assign(new Projeto(), res.data.body);
        if(copiar){
          this.projeto.id = 0;
        }
        for (let i = 0; i < this._milestone.length; i++) {
          if (this._milestone[i] == this.projeto.milestoneAtivo) {
            milestoneExiste = true;
            break;
          }
        }

        if (!milestoneExiste && this.projeto.milestoneAtivo.length > 0  && this.projeto.milestoneFechado != "S") {
          this.localizarMilestone();
        }
      }

      this.popularCampos();

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async localizarMilestone() {
    let filtros = new Array<Filtro>;
    let filtro: Filtro;

    try {
      filtro = new Filtro(FiltroConst.MILESTONE_NAME, this.projeto.milestoneAtivo);
      filtros.push(filtro);
      let res = await this._projetoService.localizarMilestone(filtros);
      if (AmfUtil.validarResponse(res)) {
        let milestone = res.data.body;
        this._milestone.push(milestone);
        this.formulario.controls['milestone'].setValue(milestone.name);
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  chkMarcar_change(row: any){
    let index = this._versoes.indexOf(row);
    this._versoes[index].check ? this._versoes[index].check = false : this._versoes[index].check = true;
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
