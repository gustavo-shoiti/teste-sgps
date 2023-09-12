import { NotificationService } from 'src/app/service/shared/notification.service';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { TableUtil } from 'src/app/util/table-util';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { AgendamentoGeralDesenvolvimentoService } from 'src/app/service/web/agendamento-geral-desenvolvimento.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProjetoTreinamento } from 'src/app/model/web/projeto-treinamento';
import { ProjetoAnaliseRisco } from 'src/app/model/web/projeto-risco';
import { Projeto } from 'src/app/model/web/projeto';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { Router } from '@angular/router';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { SelectOption } from '@kolkov/angular-editor';
import { CardComponent } from 'src/app/shared/card/card.component';
import { DateField } from 'src/app/util/date-field-util';
import { AlertConst } from 'src/app/const/alert-const';

export class ItemTreinamento {
  constructor(
    public fkIdProjeto: number,
    public data: Date,
    public assunto: string,
    public local: string,
    public horario: string,
    public cargaHoraria: string,
    public instrutor: string,
  ) { }
}

export class ItemAnalise {
  constructor(
    public fkIdProjeto: number,
    public dataIdentificacao: Date,
    public risco: string,
    public fonte: string,
    public probabilidade: number,
    public impacto: number,
    public exposicao: number,
    public acao: string,
  ) { }
}

@Component({
  selector: 'app-gerar-plano-projeto',
  templateUrl: './gerar-plano-projeto.component.html',
  styleUrls: ['./gerar-plano-projeto.component.scss']
})
export class GerarPlanoProjetoComponent implements OnInit {
  @ViewChild('card') card!: CardComponent;
  @ViewChild('paginaGerada') paginaGerada!: ElementRef;
  @ViewChild('revisao') revisao!: ElementRef;

  OPCOES: SelectOption[] = [
    { label: "Alta", value: "3" },
    { label: "Média", value: "2" },
    { label: "Baixa", value: "1" }
  ];

  // columnsTreinamento = new SgGridBuilder()
  //   .column("Data", "data", inputDate(), 3)
  //   .column("Assunto", "assunto", inputString(10), 7)
  //   .column("Local", "local", inputString(10), 6)
  //   .column("Horário", "horario", inputHour(), 3)
  //   .column("Carga Horária", "cargaHoraria", inputHour(), 3)
  //   .column("Instrutor", "instrutor", inputString(10), 6)
  //   .build();

  // columnsAnalise = new SgGridBuilder()
  //   .column("Data de identificação", "dataIdentificacao", inputDate(), 5)
  //   .column("Risco", "risco", inputString(10), 6)
  //   .column("Fonte", "fonte", inputString(10), 6)
  //   .column("Probabilidade", "probabilidade", inputSelect(this.OPCOES), 5)
  //   .column("Impacto", "impacto", inputSelect(this.OPCOES), 5)
  //   .column("Exposição", "exposicao", inputString(10), 4)
  //   .column("Ação", "acao", inputString(10), 5)
  //   .build();

  // refreshModel: () => void;
  // configureRefreshModel = this.setRefreshModel.bind(this);

  _rows_equipe = new Array();
  _gdEquipe = new Array();
  _cmbEquipe = new Array();
  _cmbEquipeOption = new Array();
  _cmdMilestone = new Array();
  _cmdMilestoneOption = new Array();
  _gdTreinamentos: ItemTreinamento[] = [];
  _gdAnaliseRisco: ItemAnalise[] = [];
  arrayUsuario = new Array();
  arrayPO = new Array();
  arrayGerente = new Array();
  arrayAuditor = new Array();
  treinamentosItens = new Array();
  analiseItens = new Array();

  tabSelecionada: string = "";
  dataAtual: string = "";

  _tableConfig = TableUtil.getConfig();

  formulario!: FormGroup;
  formularioRevisao!: FormGroup;
  formularioPaginaGerada!: FormGroup;

  treinamento: Boolean = true;
  possuiSWI: Boolean = false;
  alterou: Boolean = false;
  btnTreinamento: Boolean = true;
  btnAnalise: Boolean = true;
  carregando: Boolean = false;
  disabledTab: boolean = true;

  constructor(private _utilitarioService: UtilitarioService,
    private _equipeService: EquipeService,
    private _projetoService: ProjetoService,
    private _agendamentoGeralDesenvolvimentoService: AgendamentoGeralDesenvolvimentoService,
    private _alertService: AlertService,
    private _notificationService: NotificationService,
    private _router: Router) {
    this.carregarForm();
  }

  ngOnInit() {
    // this.modalGerarPlanoProjeto.show();
    this.buscarDataServidor();
    this.listarEquipe();
  }

  open() {
    this.card.show()
    this.buscarDataServidor();
    this.listarEquipe();
  }

  // setRefreshModel(refreshModel: () => void) {
  //   this.refreshModel = refreshModel;
  // }

  confirmarEdit(row: number, item: ItemAnalise, field: string, value: any): boolean {
    return true;
  }

  addLinhaTreinamento() {
    let fkIdProjeto = this.formulario.controls['milestone'].value;
    this._gdTreinamentos.push(new ItemTreinamento(Number(fkIdProjeto), new Date(this.dataAtual), '', '', '', '', ''));
    // this.refresh();
  }

  addLinhaAnalise() {
    let fkIdProjeto = this.formulario.controls['milestone'].value;
    this._gdAnaliseRisco.push(new ItemAnalise(Number(fkIdProjeto), new Date(this.dataAtual), '', '', 1, 1, 0, ''));
    // this.refresh();
  }

  // private refresh() {
  //   if (this.refreshModel)
  //     this.refreshModel();
  // }

  //---------

  carregarForm() {
    this.formulario = new FormGroup({
      equipe: new FormControl('', Validators.required),
      milestone: new FormControl('', Validators.required)
    })

    this.formularioRevisao = new FormGroup({
      numeroRevisaoEscopo: new FormControl('', Validators.required),
      numeroRevisaoEsforco: new FormControl('', Validators.required)
    })

    this.formularioPaginaGerada = new FormGroup({
      paginaGerada: new FormControl('')
    })
  }

  hide() {
    // this.modalGerarPlanoProjeto.hide();
  }

  onGetMessages(): any {
    return TableUtil.getMessagesDefault();
  }

  async buscarDataServidor() {
    try {
      let res = await this._utilitarioService.dataAtual("YYYY-MM-DD");
      let dataAtual = Object.assign(new Date, res.data.body);
      this.dataAtual = dataAtual.getFullYear() + '-' + ((dataAtual.getMonth() + 1) > 9 ? dataAtual.getMonth() + 1 : '0' + (dataAtual.getMonth() + 1)) + '-' + ((dataAtual.getDate()) > 9 ? dataAtual.getDate() : '0' + (dataAtual.getDate()));
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)
    }
  }

  async listarEquipe() {
    try {
      let res = await this._equipeService.listar(new Array());
      this._cmbEquipe = Object.assign(new Array, res.data.body);
      this._cmbEquipeOption = res.data.body.map(
        (equipe: any) => new Option(equipe.descricao, equipe.id)
      );

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)

    }
  }

  async listarMilestones() {
    let filtro = new Array<Filtro>();

    try {
      filtro.push(new Filtro(FiltroConst.PROJETO_ID_EQUIPE, this.formulario.controls['equipe'].value));
      let res = await this._projetoService.listar(filtro);
      this._cmdMilestone = Object.assign(new Array(), res.data.body);
      this._cmdMilestoneOption = res.data.body.map((milestone: any) => new Option(milestone.milestoneAtivo, milestone.id))
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)

    }
  }

  async salvarEGerarPlanoProjeto() {
    let escopo = this.formularioRevisao.controls['numeroRevisaoEscopo'].value;
    let esforco = this.formularioRevisao.controls['numeroRevisaoEsforco'].value;

    if (escopo == "" || esforco == "") {
      this.tabSelecionada = 'tabRevisao';
      this._notificationService.error("Atenção", "Insira o Número da revisão do escopo e esforço!");
      this.revisao.nativeElement.click();
      return;
    }

    this.salvarProjetoTreinamento();
    this.salvarProjetoAnaliseRisco();
    this.gerarPlanoProjeto();

    this.tabSelecionada = 'tabPaginaGerada';

  }

  async salvarProjetoTreinamento() {
    if (this._gdTreinamentos.length != 0) {
      try {
        this.treinamentosItens = new Array();
        let itensTreinamento = new ProjetoTreinamento();

        this._gdTreinamentos.forEach(itens => {
          let data = new Date(itens.data);

          itensTreinamento.fkIdProjeto = itens.fkIdProjeto;
          itensTreinamento.data = data.getFullYear() + '-' + ((data.getMonth() + 1) > 9 ? data.getMonth() + 1 : '0' + (data.getMonth() + 1)) + '-' + ((data.getDate()) > 9 ? data.getDate() : '0' + (data.getDate()));
          itensTreinamento.assunto = itens.assunto;
          itensTreinamento.local = itens.local;
          itensTreinamento.horario = itens.horario.replace(":",'');
          itensTreinamento.cargaHoraria = itens.cargaHoraria.replace(":",'');
          itensTreinamento.instrutor = itens.instrutor;

          this.treinamentosItens.push(itensTreinamento);

          itensTreinamento = new ProjetoTreinamento();
        });

        await this._projetoService.salvarProjetoTreinamento(this.treinamentosItens);
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)
      }
    }
  }

  async salvarProjetoAnaliseRisco() {
    if (this._gdAnaliseRisco.length != 0) {
      try {
        this.analiseItens = new Array();
        let itensAnalise: ProjetoAnaliseRisco = new ProjetoAnaliseRisco();

        this._gdAnaliseRisco.forEach(itens => {
          let data = new Date(itens.dataIdentificacao);

          itensAnalise.fkIdProjeto = itens.fkIdProjeto;
          itensAnalise.dataIdentificacao = data.getFullYear() + '-' + ((data.getMonth() + 1) > 9 ? data.getMonth() + 1 : '0' + (data.getMonth() + 1)) + '-' + ((data.getDate()) > 9 ? data.getDate() : '0' + (data.getDate()));
          itensAnalise.risco = itens.risco;
          itensAnalise.fonte = itens.fonte;
          itensAnalise.probabilidade = itens.probabilidade;
          itensAnalise.impacto = itens.impacto;
          itensAnalise.exposicao = itens.exposicao;
          itensAnalise.acao = itens.acao;

          this.analiseItens.push(itensAnalise);

          itensAnalise = new ProjetoAnaliseRisco();
        });

        await this._projetoService.salvarProjetoAnaliseRisco(this.analiseItens);
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)
      }
    }
  }

  async redirecionarLink(tipoRedirecionamento: String) {

    let escopo = this.formularioRevisao.controls['numeroRevisaoEscopo'].value;
    let esforco = this.formularioRevisao.controls['numeroRevisaoEsforco'].value;
    let equipe = this.formulario.controls['equipe'].value;
    let milestone = this.formulario.controls['milestone'].value;

    if (equipe == '' || milestone == '') {
      await this._notificationService.error("Atenção", "Selecione Equipe e Milestone!", 5)
      return;
    }

    let urlItens: String = (milestone as Projeto).urlItensConfiguracao;
    urlItens = "http://projetos.sgsistemas.com.br/sgsistemas/browser/";

    if (tipoRedirecionamento == "Escopo") {
      if (escopo == "") {
        await this._notificationService.error("Atenção", "Insira o Número da revisão do escopo!", 5)
        this.revisao.nativeElement.click();
        return;
      }
      window.open(urlItens + "Escopo" + equipe.descricao + ".html?rev=" + escopo);
    } else {
      if (esforco == "") {
        await this._notificationService.error("Atenção", "Insira o Número da revisão do esforço!", 5)
        this.revisao.nativeElement.click();
        return;
      }
      window.open(urlItens + "ApontamentoHoras" + equipe.descricao + ".pdf?rev=" + esforco);

    }
  }

  async gerarPlanoProjeto() {
    let arrayGeral: Array<any> = new Array();

    arrayGeral[0] = this.arrayUsuario[0];
    arrayGeral[1] = this.arrayPO[0];
    arrayGeral[2] = this.arrayGerente[0];
    arrayGeral[3] = this.arrayAuditor[0];
    arrayGeral[4] = this.formulario.controls['milestone'].value.toString();
    arrayGeral[5] = this.treinamentosItens;
    arrayGeral[6] = this.analiseItens;
    arrayGeral[7] = this.formularioRevisao.controls['numeroRevisaoEscopo'].value;
    arrayGeral[8] = this.formularioRevisao.controls['numeroRevisaoEsforco'].value;

    try {
      let res = await this._projetoService.gerarPlanoProjeto(arrayGeral);
      this.onResultGerarProjeto(res);
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)

    }
  }

  async onResultGerarProjeto(res: any) {
    if (typeof await res.data.body === 'string') {
      let string = res.data.body;
      if (string.substr(0, 18) as String == "possuiPlanoProjeto") {

        let milestone = this._cmdMilestone.find(m => m.id == this.formulario.controls['milestone'].value);

        let finalLink: String = milestone.milestoneAtivo.toLowerCase();
        finalLink = finalLink.replace(" ", "-");
        let linkFinal: String = finalLink.slice(0, -6) + "-" + finalLink.substring(finalLink.length - 6);
        let link: String = "http://projetos.sgsistemas.com.br/sgsistemas/wiki/planos/" + linkFinal;
        let texto: String = "Geração do plano de projeto não realizada! \n" +
          "Motivo: o plano de projeto já existe no banco. \n" +
          "Caso queira alterar o existente, clique em <b><a href='" + link + "' target='_blank'>" + milestone.milestoneAtivo + "</a></b>";

        await this._alertService.withLink("Atenção", texto.toString(), "", '');
        this.formularioPaginaGerada.controls['paginaGerada'].setValue(string.substr(18) as String);
      } else {
        await this._alertService.message("Informação", "Plano de projeto gerado com sucesso!");
        this.formularioPaginaGerada.controls['paginaGerada'].setValue(string as String);
      }
      this.paginaGerada.nativeElement.click();
    } else if (typeof await res.data.body === 'number') {
      let number = res.data.body;

      switch (number) {
        case 1:
          await this._alertService.message("Atenção", "Antes de Gerar o Projeto é Necessário Abrir as Atas!");
          break;
        case 2:
          await this._alertService.message("Atenção", "Projeto sem Ata de Reunião Mensal! \nVerifique e tente Novamente!");
          break;
        case 3:
          await this._alertService.message("Atenção", "Equipe sem Ticket Básico! \nVerifique e tente Novamente!");
          break;
        case 4:
          await this._alertService.message("Atenção", "Equipe sem Diretrizes de Desenvolvimento! \nVerifique e tente Novamente!");
          break;
        case 5:
          await this._alertService.message("Atenção", "Equipe sem Medição e Análise! \nVerifique e tente Novamente!");
          break;
        case 6:
          await this._alertService.message("Atenção", "Equipe sem Plano Gerência de Configuração! \nVerifique e tente Novamente!");
          break;
        case 7:
          await this._alertService.message("Atenção", "Projeto sem Auditor GC! \nVerifique e tente Novamente!");
          break;
      }
    }
  }

  async listarGridEquipe() {
    if (this.formulario.controls['milestone'].value != "") {
      let filtros = new Array(new Filtro(FiltroConst.APONTAMENTO_ID_PROJETO, this.formulario.controls['milestone'].value), new Filtro(FiltroConst.USUARIO_EQUIPE_PADRAO, this.formulario.controls['equipe'].value));
      try {
        this.carregando = true;
        let res = await this._agendamentoGeralDesenvolvimentoService.listarUsuarioProjeto(filtros);
        this.carregando = false;

        this.onResultListarGridEquipe(res);
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)

      }
    }
  }

  onResultListarGridEquipe(res: any) {
    if (res != null) {
      this._gdEquipe = new Array();

      let totalSprint1: number = 0;
      let totalSprint2: number = 0;
      let totalSprint3: number = 0;
      let totalSprint4: number = 0;
      let totalHoras: number = 0;

      let totalizadorEquipe: AgendamentoGeral = new AgendamentoGeral();
      let totalizadorGeral: AgendamentoGeral = new AgendamentoGeral();

      let resposta = Object.assign(new Array(), res.data.body);

      this.arrayUsuario = new Array(resposta.usuario);
      this.arrayPO = new Array(resposta.po);
      this.arrayGerente = new Array(resposta.gerente);
      this.arrayAuditor = new Array(resposta.auditor);

      // LINHA DE USUARIOS
      this.arrayUsuario[0].forEach((apUsuario: any) => {
        if (apUsuario.nomeUsuario != "SWI Processos e Qualidade") {
          apUsuario.horasSprint1 = this.deletarAposPonto(apUsuario.horasSprint1);
          apUsuario.horasSprint2 = this.deletarAposPonto(apUsuario.horasSprint2);
          apUsuario.horasSprint3 = this.deletarAposPonto(apUsuario.horasSprint3);
          apUsuario.horasSprint4 = this.deletarAposPonto(apUsuario.horasSprint4);
          apUsuario.horasTotal = this.deletarAposPonto(apUsuario.horasTotal);

          this._gdEquipe.push(apUsuario);

          totalSprint1 = Number(totalSprint1) + Number(apUsuario.horasSprint1);
          totalSprint2 = Number(totalSprint2) + Number(apUsuario.horasSprint2);
          totalSprint3 = Number(totalSprint3) + Number(apUsuario.horasSprint3);
          totalSprint4 = Number(totalSprint4) + Number(apUsuario.horasSprint4);
          totalHoras = Number(totalHoras) + Number(apUsuario.horasTotal);
        }
      });

      totalizadorEquipe.nomeUsuario = "Total Equipe";
      totalizadorEquipe.curriculoUsuario = "";
      totalizadorEquipe.funcaoUsuario = "";
      totalizadorEquipe.linkFuncao = "";
      totalizadorEquipe.horasSprint1 = totalSprint1;
      totalizadorEquipe.horasSprint2 = totalSprint2;
      totalizadorEquipe.horasSprint3 = totalSprint3;
      totalizadorEquipe.horasSprint4 = totalSprint4;
      totalizadorEquipe.horasTotal = totalHoras;

      this._gdEquipe.push(totalizadorEquipe);

      //LINHA DE P.O.

      this.arrayPO[0].forEach((apPO: any) => {
        apPO.horasSprint1 = this.deletarAposPonto(apPO.horasSprint1);
        apPO.horasSprint2 = this.deletarAposPonto(apPO.horasSprint2);
        apPO.horasSprint3 = this.deletarAposPonto(apPO.horasSprint3);
        apPO.horasSprint4 = this.deletarAposPonto(apPO.horasSprint4);
        apPO.horasTotal = this.deletarAposPonto(apPO.horasTotal);

        this._gdEquipe.push(apPO);

        totalSprint1 = Number(totalSprint1) + Number(apPO.horasSprint1);
        totalSprint2 = Number(totalSprint2) + Number(apPO.horasSprint2);
        totalSprint3 = Number(totalSprint3) + Number(apPO.horasSprint3);
        totalSprint4 = Number(totalSprint4) + Number(apPO.horasSprint4);
        totalHoras = Number(totalHoras) + Number(apPO.horasTotal);
      });

      //LINHA DE GERENTE
      this.arrayGerente[0].forEach((apGerente: any) => {
        apGerente.horasSprint1 = this.deletarAposPonto(apGerente.horasSprint1);
        apGerente.horasSprint2 = this.deletarAposPonto(apGerente.horasSprint2);
        apGerente.horasSprint3 = this.deletarAposPonto(apGerente.horasSprint3);
        apGerente.horasSprint4 = this.deletarAposPonto(apGerente.horasSprint4);
        apGerente.horasTotal = this.deletarAposPonto(apGerente.horasTotal);

        this._gdEquipe.push(apGerente);

        totalSprint1 = Number(totalSprint1) + Number(apGerente.horasSprint1);
        totalSprint2 = Number(totalSprint2) + Number(apGerente.horasSprint2);
        totalSprint3 = Number(totalSprint3) + Number(apGerente.horasSprint3);
        totalSprint4 = Number(totalSprint4) + Number(apGerente.horasSprint4);
        totalHoras = Number(totalHoras) + Number(apGerente.horasTotal);
      });

      //LINHA DE SQA/PPQA
      this.arrayUsuario[0].forEach((apUsuario: any) => {
        if (apUsuario.nomeUsuario == "SWI Processos e Qualidade") {
          apUsuario.horasSprint1 = this.deletarAposPonto(apUsuario.horasSprint1);
          apUsuario.horasSprint2 = this.deletarAposPonto(apUsuario.horasSprint2);
          apUsuario.horasSprint3 = this.deletarAposPonto(apUsuario.horasSprint3);
          apUsuario.horasSprint4 = this.deletarAposPonto(apUsuario.horasSprint4);
          apUsuario.horasTotal = this.deletarAposPonto(apUsuario.horasTotal);

          this._gdEquipe.push(apUsuario);

          totalSprint1 = Number(totalSprint1) + Number(apUsuario.horasSprint1);
          totalSprint2 = Number(totalSprint2) + Number(apUsuario.horasSprint2);
          totalSprint3 = Number(totalSprint3) + Number(apUsuario.horasSprint3);
          totalSprint4 = Number(totalSprint4) + Number(apUsuario.horasSprint4);
          totalHoras = Number(totalHoras) + Number(apUsuario.horasTotal);

          this.possuiSWI = true;
        }
      });

      if (!this.possuiSWI) {
        let SWIProcesso: AgendamentoGeral = new AgendamentoGeral();
        SWIProcesso.nomeUsuario = "SWI Processos e Qualidade";
        SWIProcesso.curriculoUsuario = "";
        SWIProcesso.funcaoUsuario = "";
        SWIProcesso.linkFuncao = "";
        SWIProcesso.horasSprint1 = 0;
        SWIProcesso.horasSprint2 = 0;
        SWIProcesso.horasSprint3 = 0;
        SWIProcesso.horasSprint4 = 0;
        SWIProcesso.horasTotal = 0;

        this._gdEquipe.push(SWIProcesso);
      }

      //LINHA DE AUDITOR

      this.arrayAuditor[0].forEach((apAuditor: any) => {
        apAuditor.horasSprint1 = this.deletarAposPonto(apAuditor.horasSprint1);
        apAuditor.horasSprint2 = this.deletarAposPonto(apAuditor.horasSprint2);
        apAuditor.horasSprint3 = this.deletarAposPonto(apAuditor.horasSprint3);
        apAuditor.horasSprint4 = this.deletarAposPonto(apAuditor.horasSprint4);
        apAuditor.horasTotal = this.deletarAposPonto(apAuditor.horasTotal);

        this._gdEquipe.push(apAuditor);

        totalSprint1 = Number(totalSprint1) + Number(apAuditor.horasSprint1);
        totalSprint2 = Number(totalSprint2) + Number(apAuditor.horasSprint2);
        totalSprint3 = Number(totalSprint3) + Number(apAuditor.horasSprint3);
        totalSprint4 = Number(totalSprint4) + Number(apAuditor.horasSprint4);
        totalHoras = Number(totalHoras) + Number(apAuditor.horasTotal);
      });

      totalizadorGeral.nomeUsuario = "Total Geral";
      totalizadorGeral.curriculoUsuario = "";
      totalizadorGeral.funcaoUsuario = "";
      totalizadorGeral.linkFuncao = "";
      totalizadorGeral.horasSprint1 = totalSprint1;
      totalizadorGeral.horasSprint2 = totalSprint2;
      totalizadorGeral.horasSprint3 = totalSprint3;
      totalizadorGeral.horasSprint4 = totalSprint4;
      totalizadorGeral.horasTotal = totalHoras;

      this._gdEquipe.push(totalizadorGeral);

    } else {
      this._gdEquipe = new Array();
    }
  }

  tratarLink(link: string) {
    window.open(link);
  }


  deletarAposPonto(item: number) {
    let stringFormatada = item.toString().slice(0, item.toString().indexOf('.'));
    return Number(stringFormatada);
  }

  close() {
    this.card.hide()
    this.carregarForm();
    this._gdTreinamentos = [];
    this._gdAnaliseRisco = [];
    this._gdEquipe = [];
  }

  verificaAlterou() {
    this.alterou = true;
  }

  direcionarCurriculo(row: any) {
    if (row.nomeUsuario != "Total Geral" && row.nomeUsuario != "SWI Processos e Qualidade" && row.nomeUsuario != "Total Equipe") {
      window.open(row.curriculoUsuario);
    }
  }

  direcionarPapeis(row: any) {
    if (row.nomeUsuario != "Total Geral" && row.nomeUsuario != "SWI Processos e Qualidade" && row.nomeUsuario != "Total Equipe") {
      window.open(row.linkFuncao);
    }
  }

  selecionarAba(aba: string) {
    this.btnTreinamento = true;
    this.btnAnalise = true;
    switch (aba) {
      case 'treinamento':
        this.btnTreinamento = false;
        break;
      case 'analise':
        this.btnAnalise = false;
        break;
    }
  }

  salvarLinhaTreinamento(coluna: string, valor: any, linha: number) {
    switch (coluna) {
      case 'data':
        this._gdTreinamentos[linha].data = new Date(valor + " 00:00:00");
        break;
      case 'assunto':
        this._gdTreinamentos[linha].assunto = valor;
        break;
      case 'local':
        this._gdTreinamentos[linha].local = valor;
        break;
      case 'horario':
        this._gdTreinamentos[linha].horario = valor;
        break;
      case 'cargaHoraria':
        this._gdTreinamentos[linha].cargaHoraria = valor;
        break;
      case 'instrutor':
        this._gdTreinamentos[linha].instrutor = valor;
        break;
    }
  }

  salvarLinhaAnalise(coluna: string, valor: any, linha: number) {
    switch (coluna) {
      case 'dataIdentificacao':
        this._gdAnaliseRisco[linha].dataIdentificacao = new Date(valor + " 00:00:00");
        break;
      case 'risco':
        this._gdAnaliseRisco[linha].risco = valor;
        break;
      case 'fonte':
        this._gdAnaliseRisco[linha].fonte = valor;
        break;
      case 'probabilidade':
        this._gdAnaliseRisco[linha].probabilidade = valor;
        break;
      case 'impacto':
        this._gdAnaliseRisco[linha].impacto = valor;
        break;
      case 'exposicao':
        this._gdAnaliseRisco[linha].exposicao = valor;
        break;
      case 'acao':
        this._gdAnaliseRisco[linha].acao = valor;
        break;
    }
  }

}
