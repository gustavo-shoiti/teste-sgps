import { Component, HostListener, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { OrdemServicoComponent } from '../ordem-servico/ordem-servico.component';
import { ExportaGrid } from 'src/app/util/exporta-gid';
import { TabVenService } from 'src/app/service/sgps/tabven.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationConst } from 'src/app/const/notification-const';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { TracService } from 'src/app/service/web/trac.service';
import { ModatpService } from 'src/app/service/sgps/modatp.service';
import { TipoAtendimento } from 'src/app/const/tipo-atendimento';
import { TipCliService } from 'src/app/service/sgps/tipcli.service';
import { DepartamentoService } from 'src/app/service/web/departamento.service';
import { TabMunService } from 'src/app/service/sgps/tabmun.service';
import { DateField } from 'src/app/util/date-field-util';
import { TelaFormatoArquivoOrdemServicoComponent } from '../ordem-servico/tela-formato-arquivo-ordem-servico/tela-formato-arquivo-ordem-servico.component';
import { PermissionUtil } from 'src/app/util/permission-util';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { UsuarioFiltroService } from 'src/app/service/web/usuario-filtro.service';
import { ModalAtendimentoOrdemServicoComponent } from '../../suporte/monitor-operacoes/modal-atendimento-ordem-servico/modal-atendimento-ordem-servico.component';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { HomeComponent } from 'src/app/component/home/home.component';
import { TicketHistoricoService } from 'src/app/service/web/ticket-historico.service';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { OSManagerService } from 'src/app/service/sgps/osmanager.service';

@Component({
  selector: 'app-listagem-ordem-servico',
  templateUrl: './listagem-ordem-servico.component.html',
  styleUrls: ['./listagem-ordem-servico.component.scss'],
})
export class ListagemOrdemServicoComponent {
  @ViewChild('telaOrdemServico') telaOrdemServico!: OrdemServicoComponent;
  @ViewChild('modalFormatoArquivoOrdemServico')
  modalFormatoArquivoOrdemServico!: TelaFormatoArquivoOrdemServicoComponent;
  @ViewChild('modalAtendimentoOrdemServico')
  modalAtendimentoOrdemServico!: ModalAtendimentoOrdemServicoComponent;

  formulario!: FormGroup;

  colunas = [
    {
      idx: 0,
      id: 'codord',
      width: 100,
      header: 'O.S',
      field: 'suptec.codord',
      tipo: 'inteiro',
      visivel: true,
    },
    {
      idx: 1,
      id: 'codcli10',
      width: 70,
      header: 'Código',
      field: 'cliente.cadcli.codcli10',
      tipo: 'inteiro',
      visivel: false,
    },
    {
      idx: 2,
      id: 'nomefan10',
      width: 250,
      header: 'Cliente',
      field: 'cliente.cadcli.nomefan10',
      tipo: 'string',
      visivel: true,
    },
    {
      idx: 3,
      id: 'cgccpf10',
      width: 120,
      header: 'CNPJ',
      field: 'cliente.cadcli.cgccpf10',
      tipo: 'inteiro',
      visivel: true,
    },
    {
      idx: 4,
      id: 'data',
      width: 100,
      header: 'Data O.S',
      field: 'suptec.data',
      tipo: 'data',
      visivel: true,
      data: true,
    },
    {
      idx: 5,
      id: 'dataultimamodificacao',
      width: 140,
      header: 'Data Modificação',
      field: 'dataUltimaModificacao',
      tipo: 'data',
      visivel: false,
      data: true,
    },
    {
      idx: 6,
      id: 'dataversao',
      width: 80,
      header: 'Versão',
      field: 'suptec.dataversao',
      tipo: 'inteiro',
      visivel: false,
      data: true,
    },
    {
      idx: 7,
      id: 'datafim',
      width: 90,
      header: 'Data Final',
      field: 'protec.datafim',
      tipo: 'data',
      visivel: false,
      data: true,
    },
    {
      idx: 8,
      id: 'horafim',
      width: 80,
      header: 'Hora Final',
      field: 'protec.horafim',
      tipo: 'data',
      visivel: false,
      data: true,
    },
    {
      idx: 9,
      id: 'hora',
      width: 80,
      header: 'Horário',
      field: 'suptec.hora',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 10,
      id: 'contato',
      width: 100,
      header: 'Contato',
      field: 'suptec.contato',
      tipo: 'string',
      visivel: true,
    },
    {
      idx: 11,
      id: 'descricaoOS',
      width: 500,
      header: 'Descrição O.S',
      field: 'suptec.descricaoOS',
      tipo: 'string',
      visivel: true,
    },
    {
      idx: 12,
      id: 'observacao',
      width: 150,
      header: 'Observação',
      field: 'suptec.observacao',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 13,
      id: 'nomeTecnico',
      width: 150,
      header: 'Técnico',
      field: 'nomeTecnico',
      tipo: 'string',
      visivel: true,
    },
    {
      idx: 14,
      id: 'descricaoSituacao',
      width: 130,
      header: 'Situação',
      field: 'descricaoSituacao',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 15,
      id: 'dataSituacao',
      width: 140,
      header: 'Data da Situação',
      field: 'dataSituacao',
      tipo: 'data',
      visivel: false,
      dataHora: true,
    },
    {
      idx: 16,
      id: 'produto',
      width: 120,
      header: 'Produto',
      field: 'produto',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 17,
      id: 'modulo',
      width: 200,
      header: 'Módulo',
      field: 'modulo',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 18,
      id: 'categoriaDescrita',
      width: 160,
      header: 'Categoria',
      field: 'categoriaDescrita',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 19,
      id: 'ultimoAtendimento',
      width: 100,
      header: 'Ultimo Atendimento',
      field: 'ultimoAtendimento',
      tipo: 'data',
      visivel: false,
    },
    {
      idx: 20,
      id: 'dataUltimoAtendimento',
      width: 90,
      header: 'Tempo Atendimento',
      field: 'faltaDefinir',
      tipo: 'string',
      visivel: false,
      data: true,
    },
    {
      idx: 21,
      id: 'totalTempoOS',
      width: 90,
      header: 'Tempo da O.S',
      field: 'faltaDefinir',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 22,
      id: 'solucao',
      width: 200,
      header: 'Solução',
      field: 'suptec.solucaoOS',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 23,
      id: 'sla',
      width: 30,
      header: 'S.L.A (Prioridade)',
      field: 'sla',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 24,
      id: 'prazoOS',
      width: 30,
      header: 'S.L.A Previsão Interna',
      field: 'prazoOS',
      tipo: 'data',
      visivel: false,
    },
    {
      idx: 25,
      id: 'fkIdOrdemServicoSG',
      width: 110,
      header: 'O.S Vinculada',
      field: 'fkIdOrdemServicoSG',
      tipo: 'inteiro',
      visivel: false,
    },
    {
      idx: 26,
      id: 'parceiro',
      width: 80,
      header: 'Distribuidor',
      field: 'parceiro',
      tipo: 'strig',
      visivel: false,
    },
    {
      idx: 27,
      id: 'classificacao',
      width: 80,
      header: 'Classificação Cliente',
      field: 'classificacao',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 28,
      id: 'pontos',
      width: 80,
      header: 'Pontos',
      field: 'pontos',
      tipo: 'inteiro',
      visivel: false,
    },
    {
      idx: 29,
      id: 'consulta',
      width: 80,
      header: 'Consulta',
      field: 'qtdeConsulta',
      tipo: 'string',
      visivel: false,
    },
    {
      idx: 30,
      id: 'dependente',
      width: 80,
      header: 'Dependente',
      field: 'qtdeDependente',
      tipo: 'inteiro',
      visivel: false,
    },
    {
      idx: 31,
      id: 'departamento',
      width: 140,
      header: 'Departamento',
      field: 'departamento',
      tipo: 'string',
      visivel: false,
    },
  ];

  _cmbFiltrarPor = new Array(
    { value: FiltroConst.ORDEM_SERVICO_CODIGO_TECNICO, texto: 'Técnico' },
    {
      value: FiltroConst.ORDEM_SERVICO_TECNICO_RESPONSAVEL,
      texto: 'Técnico Responsável',
    },
    { value: FiltroConst.ORDEM_SERVICO_CODIGO_CLIENTE, texto: 'Código Cadcli' },
    { value: FiltroConst.ORDEM_SERVICO_CODIGO_SGSCLI, texto: 'Código Sgscli' },
    { value: FiltroConst.ORDEM_SERVICO_NOME_FANTASIA, texto: 'Nome Fantasia' },
    { value: FiltroConst.ORDEM_SERVICO_CNPJ_CLIENTE, texto: 'CNPJ Cliente' },
    { value: FiltroConst.ORDEM_SERVICO_CODIGO, texto: 'Código O.S.' },
    { value: FiltroConst.ORDEM_SERVICO_DESCRICAO, texto: 'Descrição O.S.' },
    { value: FiltroConst.ORDEM_SERVICO_NOME_CONTATO, texto: 'Nome Contato' },
    { value: FiltroConst.ORDEM_SERVICO_CODIGO_SITUACAO, texto: 'Situação' },
    { value: FiltroConst.ORDEM_SERVICO_VERSAO, texto: 'Versão' },
    { value: FiltroConst.ORDEM_SERVICO_PRODUTO_CODIGO, texto: 'Produto' },
    { value: FiltroConst.ORDEM_SERVICO_MODULO_CODIGO, texto: 'Módulo' },
    { value: FiltroConst.ORDEM_SERVICO_CATEGORIA_CODIGO, texto: 'Categoria' },
    { value: FiltroConst.ORDEM_SERVICO_MUNICIPIO, texto: 'Município' },
    {
      value: FiltroConst.ORDEM_SERVICO_ULTIMO_ATENDIMENTO,
      texto: 'Último Atendimento',
    },
    { value: FiltroConst.ORDEM_SERVICO_VINCULADA_RJK, texto: 'O.S Vinculada' },
    { value: FiltroConst.ORDEM_SERVICO_PARCEIRO, texto: 'Distribuidor' },
    {
      value: FiltroConst.ORDEM_SERVICO_CLASSIFICACAO_CLIENTE,
      texto: 'Classificação Cliente',
    },
    { value: FiltroConst.ORDEM_SERVICO_SLA, texto: 'S.L.A. (Prioridade)' },
    { value: FiltroConst.ORDEM_SERVICO_CONSULTA, texto: 'Consulta' },
    { value: FiltroConst.ORDEM_SERVICO_DEPENDENTE, texto: 'Dependente' },
    { value: FiltroConst.ORDEM_SERVICO_DEPARTAMENTO, texto: 'Departamento' },
    { value: FiltroConst.ORDEM_SERVICO_SOLUCAO, texto: 'Solução' },
    {
      value: FiltroConst.ORDEM_SERVICO_DETALHES_ATENDIMENTO,
      texto: 'Detalhes do atendimento',
    }
  );

  _estados: string[] = [
    'AC',
    'AL',
    'AP',
    'AM',
    'BA',
    'CE',
    'DF',
    'GO',
    'ES',
    'MA',
    'MT',
    'MS',
    'MG',
    'PA',
    'PB',
    'PR',
    'PE',
    'PI',
    'RJ',
    'RN',
    'RS',
    'RO',
    'RR',
    'SP',
    'SC',
    'SE',
    'TO',
  ];
  _situacoes: Object[] = [
    { label: 'Ativo', data: 'A' },
    { label: 'Inativo', data: 'I' },
  ];

  _cmbFiltrarPorOption = this._cmbFiltrarPor.map(
    (opcao) => new Option(`${opcao.texto}`, opcao.value)
  );

  _cmbStatus = new Array(
    { value: 'null', texto: 'Todas em aberto' },
    { value: 'not null', texto: 'Todas fechadas' },
    { value: 'null or suptec.codsit is not null', texto: 'Todas' }
  );

  _cmbStatusOption = this._cmbStatus.map(
    (opcao) => new Option(`${opcao.texto}`, opcao.value)
  );

  _cmbClassificacao = new Array(
    { value: 'prata', texto: 'Prata' },
    { value: 'ouro', texto: 'Ouro' },
    { value: 'platina', texto: 'Platina' },
    { value: 'diamante', texto: 'Diamante' },
    { value: 'sgvip', texto: 'SGVip' }
  );

  _cmbSla = new Array(
    { value: 'alta', texto: 'ALTA' },
    { value: 'normal', texto: 'NORMAL' },
    { value: 'baixa', texto: 'BAIXA' }
  );

  _cmbComSem = new Array(
    { value: 'com', texto: 'Com' },
    { value: 'sem', texto: 'Sem' }
  );

  visiveis: Object = new Object();

  FILTRO_1 = 0;
  FILTRO_2 = 1;
  FILTRO_DE = 2;
  FILTRO_ATE = 3;
  FILTRO_STATUS = 4;

  expandirConfigColuna = false;

  // -- filtro 1
  campoValor1 = 1;
  cmbFiltrarPor1: string = '';
  selectValueFiltro1: string = '';
  inputTextValueFiltro1: string = '';
  inputNumberValueFiltro1: string = '';
  selectCheckBoxValueFiltro1: string = '';
  selectCampoFiltro1 = new Array();

  // -- filtro 2
  campoValor2 = 2;
  cmbFiltrarPor2: string = '';
  selectValueFiltro2: string = '';
  inputTextValueFiltro2: string = '';
  inputNumberValueFiltro2: string = '';
  selectCheckBoxValueFiltro2: string = '';
  selectCampoFiltro2 = new Array();

  nsQuantidadeListagem: number = 100;
  quantidadeOS: string = '0';
  status: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  colunaSelecionada = '';

  ckbConsideraDataFinal: boolean = false;
  filtroPrimeiroTecnico: Boolean = false;
  trazerTickethistorico: boolean = false;

  carregando: boolean = false;
  visible: boolean = false;

  usuario = new Usuario();

  _gdOrdemServico = new Array();

  ticketAlterar: boolean = false;
  monitorOperacaoAlterar: boolean = false;
  monitorOperacaoAlterarOutros: boolean = false;
  ordemServicoAlterar: boolean = false;
  ordemServicoAlterarOutros: boolean = false;
  marcarTodos: boolean = false;
  salvarFiltroSelecionado: boolean = true;
  ascDesc = false;
  cardName: string = 'listagem-ordem-servico';
  timeOut: any = null;


  selected: any[] = [];

  constructor(
    private _usuarioStorageService: UsuarioStorageService,
    private _tabvenService: TabVenService,
    private _notificacaoService: NotificationService,
    private _listarSGPSService: ListarSGPSService,
    private _tracService: TracService,
    private _modatpService: ModatpService,
    private _tipcliService: TipCliService,
    private _departamentoService: DepartamentoService,
    private _tabMunService: TabMunService,
    private _ordemServicoService: OrdemServicoService,
    private _usuarioFiltroService: UsuarioFiltroService,
    private _homeComponent: HomeComponent,
    private _ticketHistoricoService: TicketHistoricoService,
    private _cardManagerService: CardmanagerService,
    private _osManagerService: OSManagerService
  ) {}

  open() {
    this.loadPermissao();
    this.visible = true;
    this.usuario = this._usuarioStorageService.get();
    this.status = 'null';
    let dataInicio = new Date(new Date().setMonth(new Date().getMonth() - 6));
    this.dtDataDe = DateField.dateToString(dataInicio, 'yyyy-mm-dd');
    this.selecionarFiltroPadraoDoUsuario();
  }

  ordenar(coluna: string) {
    if (!this.ascDesc && this.colunaSelecionada == coluna) {
      this.ascDesc = true;
      this.colunaSelecionada = coluna;
      FunctionsUtil.ordenarAsc(coluna, this._gdOrdemServico);
    } else if (this.ascDesc && this.colunaSelecionada == coluna) {
      this.ascDesc = false;
      this.colunaSelecionada = coluna;
      FunctionsUtil.ordenarDesc(coluna, this._gdOrdemServico);
    } else {
      this.ascDesc = true;
      this.colunaSelecionada = coluna;
      FunctionsUtil.ordenarAsc(coluna, this._gdOrdemServico);
    }
  }

  getValue(obj: any, field: string): string {
    if (!field.indexOf('.')) return field;

    const properties = field.split('.');
    return properties.reduce(
      (prev, curr) => (prev ? prev[curr] : undefined),
      obj
    );
  }

  setVisivel(id: string) {
    this.colunas.forEach((coluna) => {
      if (coluna.id == id) {
        coluna.visivel ? (coluna.visivel = false) : (coluna.visivel = true);
      }
    });
  }

  async loadPermissao() {
    this.ticketAlterar = PermissionUtil.hasPermission(
      this._usuarioStorageService.get().permissoes,
      'Ticket',
      'alterar'
    );
    this.monitorOperacaoAlterar = PermissionUtil.hasPermission(
      this._usuarioStorageService.get().permissoes,
      'MonitorDeOperacoes',
      'alterar'
    );
    this.monitorOperacaoAlterarOutros = PermissionUtil.hasPermission(
      this._usuarioStorageService.get().permissoes,
      'MonitorDeOperacoes',
      'alterarOutros'
    );
    this.ordemServicoAlterar = PermissionUtil.hasPermission(
      this._usuarioStorageService.get().permissoes,
      'OrdemDeServico',
      'alterar'
    );
    this.ordemServicoAlterarOutros = PermissionUtil.hasPermission(
      this._usuarioStorageService.get().permissoes,
      'OrdemDeServico',
      'alterarOutros'
    );
  }

  async salvarFiltro(usuarioFiltro: UsuarioFiltro) {
    try {
      let res = await this._usuarioFiltroService.salvar(usuarioFiltro);
      if (AmfUtil.validarResponse(res)) {
        let filtros: Filtro[] = [];
        filtros.push(
          new Filtro(
            FiltroConst.USUARIO_FILTRO_ID_USUARIO,
            this.usuario.id.toString()
          )
        );
        this.listarFiltro(filtros);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  async listarFiltro(filtros: Filtro[]) {
    try {
      let res = await this._usuarioFiltroService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.usuario.filtros = res.data.body;
        this._usuarioStorageService.set(this.usuario);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  selecionarFiltroPadraoDoUsuario() {
    this.usuario.filtros.forEach(async (filtro) => {
      if (filtro.nomeTela == UsuarioFiltro.TELA_LISTAGEM_ORDEM_SERVICO) {
        switch (filtro.nomeFiltro) {
          case 'FiltrarPor':
            this.cmbFiltrarPor1 = filtro.valorSelecionado;
            await this.filtroPorFiltroChange(1);
            await this.setValorCampo(1, filtro.valorFiltro);
            break;
          case 'FiltrarPor1':
            this.cmbFiltrarPor2 = filtro.valorSelecionado;
            await this.filtroPorFiltroChange(2);
            await this.setValorCampo(2, filtro.valorFiltro);
            break;
        }
      }
    });
  }

  private setValorCampo(filtro: number, valor: string) {
    if (filtro == 1) {
      switch (this.campoValor1) {
        case 1:
          this.selectValueFiltro1 = valor;
          break;
        case 2:
          this.inputTextValueFiltro1 = valor;
          break;
        case 3:
          this.inputNumberValueFiltro1 = valor;
          break;
        case 4:
          let valorArray = valor.split('|');
          this.selectCampoFiltro1.forEach((element) => {
            valorArray.forEach((valor) => {
              if (element.codigo == valor) {
                element.selected = true;
              }
            });
          });
          break;
      }
      return;
    }
    switch (this.campoValor2) {
      case 1:
        this.selectValueFiltro2 = valor;
        break;
      case 2:
        this.inputTextValueFiltro2 = valor;
        break;
      case 3:
        this.inputNumberValueFiltro2 = valor;
        break;
      case 4:
        let valorArray = valor.split('|');
        this.selectCampoFiltro2.forEach((element) => {
          valorArray.forEach((valor) => {
            if (element.codigo == valor) {
              element.selected = true;
            }
          });
        });
        break;
    }
  }

  buscarOSSelecionado(valor: any) {
    this._gdOrdemServico.forEach((os) => {
      if (os.id == valor) {
        if (os.check) {
          os.check = false;
          return;
        }
        os.check = true;
      }
    });
    this.verificaMarcarTodos();
  }

  private verificaMarcarTodos() {
    if (this._gdOrdemServico.find((os) => !os.check)) {
      this.marcarTodos = false;
      return;
    }
    this.marcarTodos = true;
  }

  imprimeOrdensServicoSelecionadas() {
    this.modalFormatoArquivoOrdemServico.listaOSImpressao = new Array();
    if (this._gdOrdemServico == null) {
      this._notificacaoService.warning(
        NotificationConst.TITLE_WARNING,
        'Selecione ao menos uma O.S para Imprimir'
      );
    }

    this._gdOrdemServico.forEach((os) => {
      if (os.check) {
        this.modalFormatoArquivoOrdemServico.listaOSImpressao.push(
          os.suptec.codord
        );
      }
    });

    this.modalFormatoArquivoOrdemServico.imprimeUmaOs = true;
    this.modalFormatoArquivoOrdemServico.impressaoMultipla = false;
    if (this.modalFormatoArquivoOrdemServico.listaOSImpressao.length > 1) {
      this.modalFormatoArquivoOrdemServico.imprimeUmaOs = false;
      this.modalFormatoArquivoOrdemServico.impressaoMultipla = true;
    } else if (
      this.modalFormatoArquivoOrdemServico.listaOSImpressao.length == 0
    ) {
      this._notificacaoService.warning(
        NotificationConst.TITLE_WARNING,
        'Selecione ao menos uma O.S para Imprimir'
      );
      return;
    }
    this.modalFormatoArquivoOrdemServico.telaListagemOrdemServico = true;
    this.modalFormatoArquivoOrdemServico.open(
      (callback: any) => (callback = null)
    );
  }

  marcarTodosCheck() {
    if (this.marcarTodos) {
      this.marcarTodos = false;
      this._gdOrdemServico.forEach((linha) => {
        linha.check = false;
      });
    } else {
      this.marcarTodos = true;
      this._gdOrdemServico.forEach((linha) => {
        linha.check = true;
      });
    }
  }

  private selectOrdemServico(event: any) {
    this.selected = event.selected;
  }

  chkMarcar_change(row: any) {
    this._gdOrdemServico.forEach((linha) => {
      if (linha.id == row.id) {
        if (linha.check) {
          linha.check = false;
          this.marcarTodos = false;
        } else {
          linha.check = true;
        }
      }
    });
    this.verificaMarcarTodos();
  }

  alterarTipoAtendimento(row: any) {
    this.modalAtendimentoOrdemServico.alterarTipoAtendimento(row.id);
  }

  visualizaRegistro(row: any, visualizaRegistro: string) {
    const isNovoTreinamentoOpen =
    this._cardManagerService.openCards.includes('novo-treinamento');

    if (isNovoTreinamentoOpen) {
      this._osManagerService.setOSId(row.id.toString());
      this.onClose();
    } else {
      this._homeComponent.openOrdemServico(
        row.id.toString(),
        true,
        visualizaRegistro == 'S' ? true : false
      );
    }
  }

  imprimirRegistro(row: any) {
    this.modalFormatoArquivoOrdemServico.imprimeUmaOs = true;
    this.modalFormatoArquivoOrdemServico.impressaoMultipla = true;
    this.modalFormatoArquivoOrdemServico.listaOSImpressao = new Array();
    this.modalFormatoArquivoOrdemServico.listaOSImpressao.push(row.id);

    this.modalFormatoArquivoOrdemServico.open(
      (callback: any) => (callback = null)
    );
  }

  novaPesquisaSatisfacaoCliente(row: any) {
    this._notificacaoService.warning(
      NotificationConst.TITLE_WARNING,
      'Tela Pesquisa de Satisfação não esta implementada.'
    );
  }

  abreTicket(row: any) {
    this._homeComponent.openTicket(row.id.toString());
  }

  getValorCampo(filtro: number) {
    if (filtro == 1) {
      switch (this.campoValor1) {
        case 1:
          return this.selectValueFiltro1;
        case 2:
          return this.inputTextValueFiltro1;
        case 3:
          return this.inputNumberValueFiltro1;
        case 4:
          let valor = '';
          this.selectCampoFiltro1.forEach((element) => {
            if (element.selected) {
              valor += element.codigo + ',';
            }
          });
          return valor.substring(0, valor.length - 1);
        default:
          return '';
      }
    }
    switch (this.campoValor2) {
      case 1:
        return this.selectValueFiltro2;
      case 2:
        return this.inputTextValueFiltro2;
      case 3:
        return this.inputNumberValueFiltro2;
      case 4:
        let valor = '';
        this.selectCampoFiltro2.forEach((element) => {
          if (element.selected) {
            valor += element.codigo + ',';
          }
        });
        return valor.substring(0, valor.length - 1);
      default:
        return '';
    }
  }

  async listar() {
    this._gdOrdemServico = [];
    let filtros = new Array();

    if (
      this.nsQuantidadeListagem == 0 ||
      this.nsQuantidadeListagem > 99999 ||
      this.nsQuantidadeListagem == null
    ) {
      this._notificacaoService.warning(
        NotificationConst.TITLE_WARNING,
        'Selecione uma quantidade máxima de OS válida (1-99999)'
      );
      return;
    }

    if (this.cmbFiltrarPor1 != '') {
      let valorFiltro: string =
        this.cmbFiltrarPor1 == FiltroConst.ORDEM_SERVICO_CLASSIFICACAO_CLIENTE
          ? this.getValorCampo(1).replace(/,/g, '|')
          : this.getValorCampo(1);
      filtros.push(new Filtro(this.cmbFiltrarPor1, valorFiltro));
    }

    if (this.cmbFiltrarPor2 != '') {
      let valorFiltro: string =
        this.cmbFiltrarPor2 == FiltroConst.ORDEM_SERVICO_CLASSIFICACAO_CLIENTE
          ? this.getValorCampo(2).replace(/,/g, '|')
          : this.getValorCampo(2);
      filtros.push(new Filtro(this.cmbFiltrarPor2, valorFiltro));
    }

    if (this.status != '') {
      filtros.push(new Filtro(FiltroConst.ORDEM_SERVICO_STATUS, this.status));
    } else {
      this.status = 'null';
    }

    if (this.dtDataDe != '') {
      if (this.filtroPrimeiroTecnico) {
        filtros.push(
          new Filtro(
            FiltroConst.ORDEM_SERVICO_PRIMEIRO_TECNICO_DATA_DE,
            this.dtDataDe
          )
        );
      }

      if (this.ckbConsideraDataFinal) {
        filtros.push(
          new Filtro(FiltroConst.ORDEM_SERVICO_DATA_FINAL_DE, this.dtDataDe)
        );
      } else {
        filtros.push(
          new Filtro(FiltroConst.ORDEM_SERVICO_DATA_DE, this.dtDataDe)
        );
      }
    }

    if (this.dtDataAte != '') {
      if (this.filtroPrimeiroTecnico) {
        filtros.push(
          new Filtro(
            FiltroConst.ORDEM_SERVICO_PRIMEIRO_TECNICO_DATA_ATE,
            this.dtDataAte
          )
        );
      }

      if (this.ckbConsideraDataFinal) {
        filtros.push(
          new Filtro(FiltroConst.ORDEM_SERVICO_DATA_FINAL_ATE, this.dtDataAte)
        );
      } else {
        filtros.push(
          new Filtro(FiltroConst.ORDEM_SERVICO_DATA_ATE, this.dtDataAte)
        );
      }
    }

    try {
      this.carregando = true;
      let res = await this._ordemServicoService.listar(
        filtros,
        this.nsQuantidadeListagem,
        0,
        this.trazerTickethistorico
      );
      if (AmfUtil.validarResponse(res)) {
        this._gdOrdemServico = res.data.body;

        if (this.salvarFiltroSelecionado) {
          let usuarioFiltro: UsuarioFiltro = new UsuarioFiltro();
          usuarioFiltro.fkIdWebUsuario = this.usuario.id;
          usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_ORDEM_SERVICO;
          usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR;

          let valorFiltro1 =
            this.campoValor1 == 4
              ? this.getValorCampo(1).replace(/,/g, '|')
              : this.getValorCampo(1);
          usuarioFiltro.valorFiltro =
            this.cmbFiltrarPor1 +
            UsuarioFiltro.SEPARADOR_VALORES +
            valorFiltro1;

          this.salvarFiltro(usuarioFiltro);

          usuarioFiltro = new UsuarioFiltro();
          usuarioFiltro.fkIdWebUsuario = this.usuario.id;
          usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_ORDEM_SERVICO;
          usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR_1;

          let valorFiltro2 =
            this.campoValor2 == 4
              ? this.getValorCampo(2).replace(/,/g, '|')
              : this.getValorCampo(2);
          usuarioFiltro.valorFiltro =
            this.cmbFiltrarPor2 +
            UsuarioFiltro.SEPARADOR_VALORES +
            valorFiltro2;

          this.salvarFiltro(usuarioFiltro);
        }
      }
      this.carregando = false;
    } catch (error: any) {
      this.carregando = false;
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listarMunicipios(filtro: number) {
    try {
      let filtros = new Array();
      filtros.push(new Filtro(FiltroConst.TABMUN_CLIENTE_ATIVO, 'cadcli'));

      let res = await this._tabMunService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        let municipios = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = municipios.map(
            (opcao: any) =>
              new Option(`${opcao.codigo} - ${opcao.nome}`, opcao.codigo)
          );
          return;
        }
        this.selectCampoFiltro2 = municipios.map(
          (opcao: any) =>
            new Option(`${opcao.codigo}- ${opcao.nome}`, opcao.codigo)
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listarDepartamentos(filtro: number) {
    try {
      let res = await this._departamentoService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        let departamento = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = departamento.map(
            (opcao: any) => new Option(`${opcao.nome}`, opcao.id)
          );
          return;
        }
        this.selectCampoFiltro2 = departamento.map(
          (opcao: any) => new Option(`${opcao.nome}`, opcao.id)
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listarComSem(filtro: number) {
    try {
      let comSem = this._cmbComSem;
      if (filtro == 1) {
        this.selectCampoFiltro1 = comSem.map(
          (opcao) => new Option(`${opcao.texto} `, opcao.value)
        );
        return;
      }
      this.selectCampoFiltro2 = comSem.map(
        (opcao) => new Option(`${opcao.texto} `, opcao.value)
      );
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listaSLA(filtro: number) {
    try {
      let sla = this._cmbSla;
      if (filtro == 1) {
        this.selectCampoFiltro1 = sla.map(
          (opcao) => new Option(`${opcao.texto} `, opcao.value)
        );
        return;
      }
      this.selectCampoFiltro2 = sla.map(
        (opcao) => new Option(`${opcao.texto} `, opcao.value)
      );
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listaClassificacaoCliente(filtro: number) {
    try {
      let classificacao = this._cmbClassificacao;
      if (filtro == 1) {
        this.selectCampoFiltro1 = classificacao.map((opcao) => ({
          codigo: opcao.value,
          texto: opcao.texto,
          selected: false,
        }));
        return;
      }
      this.selectCampoFiltro2 = classificacao.map((opcao) => ({
        codigo: opcao.value,
        texto: opcao.texto,
        selected: false,
      }));
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listarParceiro(filtro: number) {
    try {
      let res = await this._tipcliService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        let parceiros = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = parceiros.map(
            (opcao: any) =>
              new Option(`${opcao.codtipo} - ${opcao.desctipo}`, opcao.codtipo)
          );
          return;
        }
        this.selectCampoFiltro2 = parceiros.map(
          (opcao: any) =>
            new Option(`${opcao.codtipo} - ${opcao.desctipo}`, opcao.codtipo)
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async localizarTipoAtendimento(filtro: number) {
    let ultimosAtendimentos = TipoAtendimento.tiposAtendimentos;
    if (filtro == 1) {
      this.selectCampoFiltro1 = ultimosAtendimentos.map(
        (opcao) => new Option(`${opcao.label}`, opcao.valor)
      );
      return;
    }
    this.selectCampoFiltro2 = ultimosAtendimentos.map(
      (opcao) => new Option(`${opcao.label}`, opcao.valor)
    );
  }

  private async listarCategoria(filtro: number) {
    try {
      let res = await this._listarSGPSService.listar_categorias();
      if (AmfUtil.validarResponse(res)) {
        let categorias = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = categorias['DADOS'].map((opcao: any) => ({
            codigo: opcao.codigo,
            texto: opcao.descricao,
            selected: false,
          }));
          return;
        }
        this.selectCampoFiltro2 = categorias['DADOS'].map((opcao: any) => ({
          codigo: opcao.codigo,
          texto: opcao.descricao,
          selected: false,
        }));
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listarModulos(filtro: number) {
    try {
      let res = await this._modatpService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        let modulos = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = modulos.map(
            (opcao: any) =>
              new Option(
                `${opcao.codigo} - ${opcao.descricao} : ${opcao.nomeProduto}`,
                opcao.codigo
              )
          );
          return;
        }
        this.selectCampoFiltro2 = modulos.map(
          (opcao: any) =>
            new Option(
              `${opcao.codigo} - ${opcao.descricao} : ${opcao.nomeProduto}`,
              opcao.codigo
            )
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listarProduto(filtro: number) {
    try {
      let res = await this._listarSGPSService.listar_produtos();
      if (AmfUtil.validarResponse(res)) {
        let produtos = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = produtos['DADOS'].map(
            (opcao: any) =>
              new Option(`${opcao.codigo} - ${opcao.descricao}`, opcao.codigo)
          );
          return;
        }
        this.selectCampoFiltro2 = produtos['DADOS'].map(
          (opcao: any) =>
            new Option(`${opcao.codigo} - ${opcao.descricao}`, opcao.codigo)
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async carregarVersoes(filtro: number) {
    try {
      let res = await this._tracService.listarVersionTrac();
      if (AmfUtil.validarResponse(res)) {
        let versao = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = versao.map(
            (opcao: any) => new Option(`${opcao.name}`, opcao.name)
          );
          return;
        }
        this.selectCampoFiltro2 = versao.map(
          (opcao: any) => new Option(`${opcao.name}`, opcao.name)
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listarSituacao(filtro: number) {
    try {
      let res = await this._listarSGPSService.listar_situacoes();
      if (AmfUtil.validarResponse(res)) {
        let situacao = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = situacao['DADOS'].map(
            (opcao: any) =>
              new Option(`${opcao.codsit} - ${opcao.descricao}`, opcao.codsit)
          );
          return;
        }
        this.selectCampoFiltro2 = situacao['DADOS'].map(
          (opcao: any) =>
            new Option(`${opcao.codsit} - ${opcao.descricao}`, opcao.codsit)
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private async listarTecnicos(filtro: number) {
    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, 'null'));

    try {
      let res = await this._tabvenService.listarAtivo(filtros);
      if (AmfUtil.validarResponse(res)) {
        let tecnicos = res.data.body;
        if (filtro == 1) {
          this.selectCampoFiltro1 = tecnicos.map(
            (opcao: any) =>
              new Option(`${opcao.codigo} - ${opcao.nome}`, opcao.codigo)
          );
          return;
        }
        this.selectCampoFiltro2 = tecnicos.map(
          (opcao: any) =>
            new Option(`${opcao.codigo} - ${opcao.nome}`, opcao.codigo)
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  private habilitaCampoValorFiltro(filtro: any, campoValor: number) {
    if (filtro == 1) {
      this.campoValor1 = campoValor;
      return;
    }
    this.campoValor2 = campoValor;
  }

  limparFiltro(filtro: number) {
    if (filtro == 1) {
      this.selectValueFiltro1 = '';
      this.inputTextValueFiltro1 = '';
      this.inputNumberValueFiltro1 = '';
      this.selectCheckBoxValueFiltro1 = '';
      return;
    }

    this.selectValueFiltro2 = '';
    this.inputTextValueFiltro2 = '';
    this.inputNumberValueFiltro2 = '';
    this.selectCheckBoxValueFiltro2 = '';
  }

  limparTudo() {
    this.cmbFiltrarPor1 = '';
    this.selectValueFiltro1 = '';
    this.inputTextValueFiltro1 = '';
    this.inputNumberValueFiltro1 = '';
    this.selectCheckBoxValueFiltro1 = '';

    this.cmbFiltrarPor2 = '';
    this.selectValueFiltro2 = '';
    this.inputTextValueFiltro2 = '';
    this.inputNumberValueFiltro2 = '';
    this.selectCheckBoxValueFiltro2 = '';
  }

  async filtroPorFiltroChange(filtro: number) {
    this.limparFiltro(filtro);

    switch (filtro == 1 ? this.cmbFiltrarPor1 : this.cmbFiltrarPor2) {
      case FiltroConst.ORDEM_SERVICO_CODIGO_TECNICO:
        this.listarTecnicos(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_TECNICO_RESPONSAVEL:
        this.listarTecnicos(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_CODIGO_CLIENTE:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
      case FiltroConst.ORDEM_SERVICO_CODIGO_SGSCLI:
        this.habilitaCampoValorFiltro(filtro, 3);
        break;
      case FiltroConst.ORDEM_SERVICO_NOME_FANTASIA:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
      case FiltroConst.ORDEM_SERVICO_CNPJ_CLIENTE:
        this.habilitaCampoValorFiltro(filtro, 3);
        break;
      case FiltroConst.ORDEM_SERVICO_CODIGO:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
      case FiltroConst.ORDEM_SERVICO_CODIGO:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
      case FiltroConst.ORDEM_SERVICO_DESCRICAO:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
      case FiltroConst.ORDEM_SERVICO_NOME_CONTATO:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
      case FiltroConst.ORDEM_SERVICO_CODIGO_SITUACAO:
        this.listarSituacao(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_VERSAO:
        this.carregarVersoes(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_PRODUTO_CODIGO:
        this.listarProduto(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_MODULO_CODIGO:
        this.listarModulos(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_CATEGORIA_CODIGO:
        await this.listarCategoria(filtro);
        this.habilitaCampoValorFiltro(filtro, 4);
        break;
      case FiltroConst.ORDEM_SERVICO_MUNICIPIO:
        // this.listarMunicipios(filtro);
        filtro == 1
          ? (this.selectCampoFiltro1 = new Array())
          : (this.selectCampoFiltro2 = new Array());
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_ULTIMO_ATENDIMENTO:
        this.localizarTipoAtendimento(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_VINCULADA_RJK:
        this.habilitaCampoValorFiltro(filtro, 3);
        break;
      case FiltroConst.ORDEM_SERVICO_PARCEIRO:
        this.listarParceiro(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_CLASSIFICACAO_CLIENTE:
        await this.listaClassificacaoCliente(filtro);
        this.habilitaCampoValorFiltro(filtro, 4);
        break;
      case FiltroConst.ORDEM_SERVICO_SLA:
        this.listaSLA(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_CONSULTA:
        this.listarComSem(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_DEPENDENTE:
        this.listarComSem(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_DEPARTAMENTO:
        this.listarDepartamentos(filtro);
        this.habilitaCampoValorFiltro(filtro, 1);
        break;
      case FiltroConst.ORDEM_SERVICO_SOLUCAO:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
      case FiltroConst.ORDEM_SERVICO_DETALHES_ATENDIMENTO:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
      default:
        this.habilitaCampoValorFiltro(filtro, 2);
        break;
    }
  }

  getValor(os: OrdemServico, propriedade: string): any {
    let valor: any = os;
    if (propriedade == 'suptec.data') {
      propriedade.split('.').forEach((campo) => (valor = valor[campo]));
      valor = DateField.dateFormat('dd/mm/yyyy', valor);
    } else {
      propriedade.split('.').forEach((campo) => (valor = valor[campo]));
    }

    return valor;
  }

  exportarListagemParaXLS() {
    let colunaSelecionada: Array<any> = Array();
    let arrayDados: Array<any> = new Array();

    this.colunas.forEach((coluna) => {
      if (coluna.visivel) {
        colunaSelecionada.push(coluna);
      }
    });

    this._gdOrdemServico.forEach((dados) => {
      let row = '';
      this.colunas.forEach((coluna) => {
        if (coluna.visivel) {
          row += this.getValue(dados, coluna.field) + '#|#';
        }
      });
      arrayDados.push(row);
    });

    ExportaGrid.exportarListagemParaXLS(
      colunaSelecionada,
      arrayDados,
      'OrdemServico.xls',
      'Ordens de serviços'
    );
  }

  imgConfiguracao_click() {
    if (this.expandirConfigColuna) {
      this.expandirConfigColuna = false;
    } else {
      this.expandirConfigColuna = true;
    }
  }

  async listarOrdemServicoComAtendimentoDeHoje() {
    this._gdOrdemServico = [];
    let filtros = new Array();

    if (this.selectValueFiltro1) {
      filtros.push(
        new Filtro(
          FiltroConst.TICKET_HISTORICO_FK_ID_VENDEDOR,
          this.selectValueFiltro1
        )
      );
    }
    filtros.push(
      new Filtro(FiltroConst.TICKET_HISTORICO_ATENDIMENTOS_HOJE, 'vazio')
    );

    try {
      this.carregando = true;
      let res =
        await this._ticketHistoricoService.listarOrdemServicoComAtendimentoHoje(
          filtros
        );
      if (AmfUtil.validarResponse(res)) {
        this._gdOrdemServico = Object.assign(new Array(), res.data.body);
        this.carregando = false;
        this.quantidadeOS = this._gdOrdemServico.length.toString();

        if (this._gdOrdemServico) {
          this._gdOrdemServico.forEach((os) => {});
          this.marcarTodos = true;
        } else {
          this.marcarTodos = false;
        }

        if (this.salvarFiltroSelecionado) {
          let usuarioFiltro: UsuarioFiltro = new UsuarioFiltro();
          usuarioFiltro.fkIdWebUsuario = this.usuario.id;
          usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_ORDEM_SERVICO;
          usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR;

          let valorFiltro1 =
            this.campoValor1 == 4
              ? this.getValorCampo(1).replace(/,/g, '|')
              : this.getValorCampo(1);
          usuarioFiltro.valorFiltro =
            this.cmbFiltrarPor1 +
            UsuarioFiltro.SEPARADOR_VALORES +
            valorFiltro1;

          this.salvarFiltro(usuarioFiltro);

          usuarioFiltro = new UsuarioFiltro();
          usuarioFiltro.fkIdWebUsuario = this.usuario.id;
          usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_ORDEM_SERVICO;
          usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR_1;

          let valorFiltro2 =
            this.campoValor2 == 4
              ? this.getValorCampo(2).replace(/,/g, '|')
              : this.getValorCampo(2);
          usuarioFiltro.valorFiltro =
            this.cmbFiltrarPor2 +
            UsuarioFiltro.SEPARADOR_VALORES +
            valorFiltro2;

          this.salvarFiltro(usuarioFiltro);
        }
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  onClose() {
    this._cardManagerService.removeCard(this.cardName);
    this.visible = false;
    this._gdOrdemServico = [];
  }

  novaOrdemServico() {
    this._homeComponent.novaOrdemServico.open();
  }

  ordemServico() {
    this._homeComponent.openOrdemServico();
  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {
      if (
        this._cardManagerService.getLastCard() === this.cardName && this.visible) {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopImmediatePropagation();
          this.onClose();
        }
      }
  }
}
