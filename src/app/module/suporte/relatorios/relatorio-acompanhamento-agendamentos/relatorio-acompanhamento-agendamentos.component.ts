import { Filtro } from 'src/app/model/filtro/filtro';
import { Component, HostListener, inject } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { Option } from 'src/app/model/shared/option';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AlertConst } from 'src/app/const/alert-const';
import { AcompanhamentoAgendamentoHandler } from 'src/app/handler/acompanhamento-agendamento-handler';
import { UsuarioFiltroService } from 'src/app/service/web/usuario-filtro.service';
import { ExportaGrid } from 'src/app/util/exporta-gid';
import { HomeComponent } from 'src/app/component/home/home.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';


@Component({
  selector: 'app-relatorio-acompanhamento-agendamentos',
  templateUrl: './relatorio-acompanhamento-agendamentos.component.html',
  styleUrls: ['./relatorio-acompanhamento-agendamentos.component.scss']
})
export class RelatorioAcompanhamentoAgendamentosComponent {

  visible: boolean = false;
  permiteInserir: boolean = false;
  _gdAcompanhamentoAgendamento: any[] = [];
  _cmbDepartamento: Option[] = [];
  dataAtual: string = '';
  salvarFiltrosSelecionados = true;
  tipoFiltrosSelecionadosAcompanhamento: string = '';
  valorFiltroSelecionadoAcompanhamento: string = '';
  cmbDepartamento: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  quantidadeListagem: number = 100;
  isLoading = false;
  cardName: string = 'relatorio-acompanhamento-agendamentos';
  isModalOpen: boolean = false;

  customize = false;
  colunas = [
    { id: 1, header: 'Técnico', visible: true, field: 'nomeTecnico', tipo: "string", width: 120},
    { id: 2, header: "Agendamentos", visible: true, field: 'agendamentos', tipo: "string", width: 50},
    { id: 3, header: "Atendimentos",  visible: true, field: 'atendimentos', tipo: "string", width: 50},
    { id: 4, header: "Total O.S",  visible: true, field: 'qtdeOS', tipo: "string", width: 50},
    { id: 5, header: "Média atendimento por O.S",  field: "mediaAtendimentoOS", tipo: "string", visible: true, width: 50}
  ];

  private departamentoHandler = new DepartamentoHandler();
  private acompanhamentoAgendHandler = new AcompanhamentoAgendamentoHandler();
  private usuarioStorageService = inject(UsuarioStorageService);

  constructor(private _alertService: AlertService,
    private _usuarioFiltroService: UsuarioFiltroService,
    private _homeComponent: HomeComponent,
    private _cardManagerService: CardmanagerService) { }

  open() {
    this.visible = true;
    this.carregarDepartamentos();
    this._cardManagerService.addCard("relatorio-acompanhamento-agendamentos");
  }

  onClose() {
    this.visible = false;
    this._cardManagerService.removeCard("relatorio-acompanhamento-agendamentos");
  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }

  private async carregarDepartamentos() {
    this._cmbDepartamento = await this.departamentoHandler.listarDepartamentos('nome', 'id');
    this.selecionarFiltroPadraoUsuario();
  }

  private selecionarFiltroPadraoUsuario() {
    const usuarioFiltro = this.usuarioStorageService.get().filtros;

    if (!usuarioFiltro) {
      return;
    }

    const resultadoFiltro = usuarioFiltro.filter(filtro => {
      return filtro.nomeTela == UsuarioFiltro.TELA_LISTAGEM_ACOMPANHAMENTO_AGENDAMENTO
        && filtro.nomeFiltro == UsuarioFiltro.FILTRAR_POR
    });
    if (resultadoFiltro) {
      this.cmbDepartamento = resultadoFiltro.map(obj => obj.valorFiltro).toString();
    }
  }

  private dadosParaValidar(): boolean {

    if (!this.cmbDepartamento) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Selecione um departamento");
      return false;
    }

    if (!(this.dtDataDe && this.dtDataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "As datas de inicio e fim devem ser preenchidas");
      return false;
    }
    return true;
  }

  public async carregarAcompanhamentoAgendamento() {
    if (!this.dadosParaValidar()) {
      return;
    }

    this.isLoading = true;

    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.ACOMPANHA_AGENDAM_DEPARTAMENTO, this.cmbDepartamento));
    filtro.push(new Filtro(FiltroConst.ACOMPANHA_AGENDAM_DATA_INI, this.dtDataDe));
    filtro.push(new Filtro(FiltroConst.ACOMPANHA_AGENDAM_DATA_FIM, this.dtDataAte));

    this.tipoFiltrosSelecionadosAcompanhamento = FiltroConst.ACOMPANHA_AGENDAM_DEPARTAMENTO;
    this.valorFiltroSelecionadoAcompanhamento = this.cmbDepartamento;

    this._gdAcompanhamentoAgendamento = await this.acompanhamentoAgendHandler.listarAcompanhamentoAgendamento(filtro, this.quantidadeListagem);
    this.salvarFiltro();
    this.isLoading = false;
  }

  async salvarFiltro() {
    const usuarioFiltro = new UsuarioFiltro();
    usuarioFiltro.fkIdWebUsuario = this.usuarioStorageService.get().id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_ACOMPANHAMENTO_AGENDAMENTO;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR;
    usuarioFiltro.valorFiltro = this.tipoFiltrosSelecionadosAcompanhamento + UsuarioFiltro.SEPARADOR_VALORES + this.valorFiltroSelecionadoAcompanhamento;

    await this._usuarioFiltroService.salvar(usuarioFiltro);

    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.USUARIO_FILTRO_ID_USUARIO, this.usuarioStorageService.get().id.toString()));

    const result = await this._usuarioFiltroService.listar(filtro);
    const usuario = this.usuarioStorageService.get()
    usuario.filtros = result.data.body;
    this.usuarioStorageService.set(usuario)
  }

  showConfiguracao() {
    this.customize = !this.customize;
  }

  setVisibleColumns(colunaId: number) {
    this.colunas.every(coluna => {
      if (coluna.id == colunaId) {
        coluna.visible == true ? coluna.visible = false : coluna.visible = true;
        return false;
      } else return true;
    });
  }

  exportToXLS() {
    let colunaSelecionada: Array<any> = Array();
    let arrayDados: Array<any> = new Array();

    this.colunas.forEach(coluna => {
      if (coluna.visible) {
        colunaSelecionada.push(coluna);
      }
    });
    this._gdAcompanhamentoAgendamento.forEach(dados => {
      let row = "";
      this.colunas.forEach(coluna =>{
        if(coluna.visible){
          row += dados[coluna.field] + "#|#"
        }
      })
      arrayDados.push(row)
    });
    ExportaGrid.exportarListagemParaXLS(colunaSelecionada, arrayDados, 'ListagemTickets.xls', 'Listagem de Tickets');
  }

  clickColumn(row: any, field: string) {

    if (field == 'qtdeOS') {
      this._homeComponent.abrirTelaListagemOrdemServico(row.idTecnico, 'ordemServicoAcompanhamentoAgendamento', this.dtDataDe, this.dtDataAte);
    }

    if (field == 'agendamentos') {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Essa tela ainda não foi desenvolvida!");
    }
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
}
