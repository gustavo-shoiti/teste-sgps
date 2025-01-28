import { Component, HostListener, ViewChild } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Modatp } from 'src/app/model/sgps/modatp';
import { Proatp } from 'src/app/model/sgps/proatp';
import { Pessoa } from 'src/app/model/web/pessoa';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { ModuloService } from 'src/app/service/sgps/modulo.service';
import { ProatpService } from 'src/app/service/sgps/proatp.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { RedirectRelatorio } from 'src/app/service/util/redirect-relatorio';
import { PessoaService } from 'src/app/service/web/pessoa.service';
import { TreinamentoService } from 'src/app/service/web/treinamento.service';
import { UsuarioFiltroService } from 'src/app/service/web/usuario-filtro.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { ExportaGrid } from 'src/app/util/exporta-gid';
import { NovoTreinamentoComponent } from '../novo-treinamento/novo-treinamento.component';
import { Treinamento } from '../../../../model/web/treinamento';
import { Page } from '../../../../model/shared/page';

@Component({
  selector: 'app-listagem-treinamento',
  templateUrl: './listagem-treinamento.component.html',
  styleUrls: ['./listagem-treinamento.component.scss']
})

export class ListagemTreinamentoComponent {
  @ViewChild('novoTreinamento', {static: false}) novoTreinamento!: NovoTreinamentoComponent;
  visible: boolean = false
  isLoading: boolean = false
  txtProcurarPorCnpj: boolean = false
  txtProcurarPor: boolean = false
  cmbProcurarPor: boolean = false
  salvarFiltroSelecionado: boolean = true
  visibleColumn: boolean = false

  _opcoesFiltro = [
    { value: FiltroConst.TREINAMENTO_INSTRUTOR, text: "Instrutor" },
    { value: FiltroConst.TREINAMENTO_PARTICIPANTE, text: "Participante" },
    { value: FiltroConst.TREINAMENTO_NOME_FANTASIA, text: "Nome Fantasia" },
    { value: FiltroConst.TREINAMENTO_CNPJ, text: "CNPJ" },
    { value: FiltroConst.TREINAMENTO_COD_CLI, text: "Código Cadcli" },
    { value: FiltroConst.TREINAMENTO_PRODUTO, text: "Produto" },
    { value: FiltroConst.TREINAMENTO_MODULO, text: "Módulo" }
  ];

  colunas = [
    { id: 1, header: 'Código', visible: true, field: 'id', tipo: "string", width: 150 },
    { id: 2, header: 'Instituição', visible: true, field: 'nomeInstituicao', tipo: "string", width: 120 },
    { id: 3, header: 'Local', visible: true, field: 'local', tipo: "string", width: 220 },
    { id: 4, header: 'CNPJ', visible: true, field: 'cnpj', tipo: "string", width: 220 },
    { id: 5, header: 'Cliente', visible: true, field: 'nomeCliCadCli', tipo: "string", width: 220 },
    { id: 6, header: 'Descrição', visible: true, field: 'descricao', tipo: "string", width: 220 },
    { id: 7, header: 'Instrutor', visible: true, field: 'nomeInstrutor', tipo: "string", width: 220 },
    { id: 8, header: 'Data', visible: true, field: 'datasTreinamento', tipo: "string", width: 180 },
    { id: 9, header: 'Participantes', visible: true, field: 'participantesTreinamento', tipo: "string", width: 220 },
    { id: 10, header: 'Modulo', visible: true, field: 'moduloTreinamento', tipo: "string", width: 220 },
    { id: 11, header: 'Tipo', visible: true, field: 'tipo', tipo: "string", width: 80 },
  ];

  _gdTreinamento = []
  cmbFiltrarPor = []
  _filtrarPorValores: any[] = []

  valorFiltroSelecionado: string = ""
  filtroPor: string = ""
  filtroPorValores: string = ""
  dtDataDe: string = ""
  dtDataAte: string = ""

  pessoas: Pessoa = new Pessoa()
  usuario: Usuario = new Usuario()

  nsQuantidadeListagem: number = 100
  cardName: string = "listagem-treinamento"

  constructor(private _pessoaService: PessoaService,
              private _proatService:ProatpService,
              private _notificationService: NotificationService,
              private _homeComponent: HomeComponent,
              private _moduloService: ModuloService,
              private _treinamentoService: TreinamentoService,
              private _usuario: UsuarioStorageService,
              private _usuarioFiltroService: UsuarioFiltroService,
              private _alertService: AlertService,
              private _cardManagerService: CardmanagerService
  ){
    this.usuario = _usuario.get()
  }
  open(){
    this._gdTreinamento = []
    this.visible = true
    this.selecionarFiltroPadraoDoUsuario()
  }

  closed(){
    this.visible = false
  }

  getValue(obj: any, field: string): string {
    if (!field.indexOf("."))
      return field

    const properties = field.split('.');
    return properties.reduce((prev, curr) => prev ? prev[curr] : undefined, obj)
  }

  async cmbFiltrarPor_changeHandler(limpar = true){
    if(limpar){
      this._filtrarPorValores = []
      this.cmbProcurarPor = false
      this.txtProcurarPorCnpj = false
      this.txtProcurarPor = false
      this.filtroPorValores = ""
    }
    if( this.filtroPor ) {
      if( this.filtroPor == FiltroConst.TREINAMENTO_MODULO ) {
        this.cmbProcurarPor = true
        this._filtrarPorValores = await this.listarModuloProduto()
      } else if( this.filtroPor == FiltroConst.TREINAMENTO_PARTICIPANTE || this.filtroPor == FiltroConst.TREINAMENTO_INSTRUTOR ) {
        this.cmbProcurarPor = true
        this._filtrarPorValores = await this.listarPessoa()
      } else if( this.filtroPor == FiltroConst.TREINAMENTO_PRODUTO ) {
        this.cmbProcurarPor = true
        this._filtrarPorValores = await this.listarProduto()
      } else if( this.filtroPor == FiltroConst.TREINAMENTO_CNPJ ) {
        this.txtProcurarPorCnpj = true
      }else{
        this.txtProcurarPor = true
      }
    }
  }

  private async listarPessoa() {
    const res = await this._pessoaService.listar([])
    const pessoas = res.map((pessoa: Pessoa) => ({ "label": `${pessoa.id} - ${pessoa.nome}`, "value": pessoa.id }))
    return pessoas;
  }

  private async listarProduto() {
    try {
      let produtos = await this._proatService.listar([]);
      produtos = produtos.data.body.map((produto: Proatp) => ({ "label": produto.descricao, "value": produto.codigo }))
      return produtos;
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  private async listarModuloProduto() {
    try {
      let modulos = await this._moduloService.listar([]);
      modulos = modulos.data.body.map((modulo: Modatp) => ({ "label": modulo.moduloProduto, "value": modulo.codigo }))
      return modulos
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  cadastrarNovoTreinamento(){
    this._homeComponent.novoTreinamento.open()
  }


  async listar() {

    this.isLoading = true;
    let filtros: Filtro[] = [];

    if(this.filtroPor){
      switch( this.filtroPor ) {
        case FiltroConst.TREINAMENTO_INSTRUTOR:
        case FiltroConst.TREINAMENTO_PARTICIPANTE:
          if(this.filtroPorValores){
            filtros.push(new Filtro(this.filtroPor, this.filtroPorValores))
            this.valorFiltroSelecionado = this.filtroPorValores
          }
          break;
        case FiltroConst.TREINAMENTO_CNPJ:
            filtros.push(new Filtro(this.filtroPor, this.filtroPorValores));
            this.valorFiltroSelecionado = this.filtroPorValores
          break;
        case FiltroConst.TREINAMENTO_PRODUTO:
          if( this.filtroPorValores ) {
            filtros.push(new Filtro(this.filtroPor, this.filtroPorValores))
            this.valorFiltroSelecionado = this.filtroPorValores
          }
          break;
        case FiltroConst.TREINAMENTO_MODULO:
          if( this.filtroPorValores ) {
            filtros.push(new Filtro(this.filtroPor, this.filtroPorValores))
            this.valorFiltroSelecionado = this.filtroPorValores
          }
          break;
        default:
          if( this.filtroPorValores ) {
            filtros.push(new Filtro(this.filtroPor, this.filtroPorValores))
            this.valorFiltroSelecionado = this.filtroPorValores
          }
      }
    }

    if( this.dtDataDe ) {
      filtros.push( new Filtro( FiltroConst.TREINAMENTO_DATA_DE, DateField.getMysqlDateFormat(new Date(this.dtDataDe))))
    }

    if( this.dtDataAte ) {
      filtros.push( new Filtro( FiltroConst.TREINAMENTO_DATA_ATE, DateField.getMysqlDateFormat(new Date(this.dtDataAte))))
    }

    try {
      let res = await this._treinamentoService.listar(filtros, this.nsQuantidadeListagem)
      if(AmfUtil.validarResponse(res)){
        this._gdTreinamento = res.data.body
        this.nsQuantidadeListagem = this._gdTreinamento.length
        this.salvarFiltro()
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
    this.isLoading = false
  }

  private async salvarFiltro(){
    if( this.salvarFiltroSelecionado ) {
      var usuarioFiltro: UsuarioFiltro = new UsuarioFiltro();
      usuarioFiltro.fkIdWebUsuario = this.usuario.id;
      usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_TREINAMENTO;
      usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR;
      usuarioFiltro.valorFiltro = this.filtroPor + UsuarioFiltro.SEPARADOR_VALORES + this.filtroPorValores;

      try {
        let res = await this._usuarioFiltroService.salvar(usuarioFiltro)
        if(AmfUtil.validarResponse(res)){
          let filtros: Filtro[] = []
          filtros.push(new Filtro( FiltroConst.USUARIO_FILTRO_ID_USUARIO, this.usuario.id.toString()))
          this.listarFiltro(filtros)
        }
      } catch (error: any) {
        console.error(error)
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
      }
    }
  }

  private async listarFiltro(filtros: Filtro[]){
    try {
      let res = await this._usuarioFiltroService.listar(filtros)
      if(AmfUtil.validarResponse(res)){
        this.usuario.filtros = res.data.body
        this._usuario.set(this.usuario)
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  private selecionarFiltroPadraoDoUsuario() {
    if( this.usuario.filtros ) {
      this.usuario.filtros.forEach(async usuarioFiltro => {
        if( usuarioFiltro.nomeTela == UsuarioFiltro.TELA_LISTAGEM_TREINAMENTO ) {
          this.filtroPor = usuarioFiltro.valorSelecionado
          switch( usuarioFiltro.valorSelecionado ) {
              case FiltroConst.TREINAMENTO_INSTRUTOR:
              case FiltroConst.TREINAMENTO_PARTICIPANTE:
                this._filtrarPorValores = await this.listarPessoa()
                this.filtroPorValores =  usuarioFiltro.valorFiltro
              break;
              case FiltroConst.TREINAMENTO_CNPJ:
                this.filtroPorValores =  usuarioFiltro.valorFiltro
                break;
              case FiltroConst.TREINAMENTO_PRODUTO:
                this._filtrarPorValores = await this.listarProduto()
                this.filtroPorValores =  usuarioFiltro.valorFiltro
                break;
              case FiltroConst.TREINAMENTO_MODULO:
                this._filtrarPorValores = await this.listarModuloProduto()
                this.filtroPorValores =  usuarioFiltro.valorFiltro
                break;
              default:
                this.filtroPorValores =  usuarioFiltro.valorFiltro
          }
          this.cmbFiltrarPor_changeHandler(false);
        }
      });
    }
  }

  exportarListagemParaXLS() {
    let colunaSelecionada: Array<any> = Array();
    let arrayDados: Array<any> = new Array();

    this.colunas.forEach(coluna => {
      if (coluna.visible) {
        colunaSelecionada.push(coluna);
      }
    });

    this._gdTreinamento?.forEach(dados => {
      let row = "";
      this.colunas.forEach(coluna => {
        if (coluna.visible) {
          row += this.getValue(dados, coluna.field) + "#|#"
        }
      })
      arrayDados.push(row)
    });
    ExportaGrid.exportarListagemParaXLS(colunaSelecionada, arrayDados, "treinamentosCadastrados.xls", "Treinamentos Cadastrados");
  }

  excluir(row: any) {
    const messagem = `Deseja realmente excluir o Treinamento ${row.id}`;

    this._alertService.questionYesNo(NotificationConst.TITLE_ATENCAO, messagem, () => this.excluirConfirmado(row.id),
      () => {}
    );
  }

  async excluirConfirmado(id: number) {
    try {
      await this._treinamentoService.excluir(id);
      await this.listar();
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  imprimirAvaliacao(row: any): void {
    let link = RedirectRelatorio.getEmpresa() + "/relatorio/RelatorioAvalicaoTreinamentoParticipante.php?idTreinamento=" + row.id
    window.open(link.toString(), "_blank", "scrollbars=yes, resizable=yes, height=500, width=800, top=0, left=0, scrollbars='");
  }

  showConfiguracao(){
    this.visibleColumn = !this.visibleColumn;
  }

  setVisivel(field: string) {
    this.colunas.forEach(coluna => {
      if (coluna.field == field) {
        coluna.visible ? coluna.visible = false : coluna.visible = true;
      }
    });
  }

  async visualizaRegistro(row: any) {
    const id= row.id;
    try {
      await this.novoTreinamento.alterarRegistro(id);
      console.log('Visualizando o registro do treinamento com ID:', id);
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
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

  onClose() {
    this._cardManagerService.removeCard(this.cardName);
    this.visible = false;  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
