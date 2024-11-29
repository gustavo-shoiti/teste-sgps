import { Component, HostListener } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { TabVenService } from 'src/app/service/sgps/tabven.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { DepartamentoService } from 'src/app/service/web/departamento.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { EspecialidadeTecnicoService } from 'src/app/service/web/especialidade-tecnico.service';
import { FuncaoService } from 'src/app/service/web/funcao.service';
import { UsuarioFiltroService } from 'src/app/service/web/usuario-filtro.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { CardComponent } from 'src/app/shared/card/card.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { ExportaGrid } from 'src/app/util/exporta-gid';
import { PermissionUtil } from 'src/app/util/permission-util';


@Component({
  selector: 'app-listagem-usuario',
  templateUrl: './listagem-usuario.component.html',
  styleUrls: ['./listagem-usuario.component.scss']
})
export class ListagemUsuarioComponent {

  customize: boolean = false;
  visible: boolean = false;

  colunas = [
    { id: 1, header: 'Código do Usuário', visible: true, field: 'id', tipo: "string", width: 220 },
    { id: 2, header: 'Nome do Usuário', visible: true, field: 'nome', tipo: "string", width: 120 },
    { id: 3, header: 'login', visible: true, field: 'login', tipo: "string", width: 220 },
    { id: 4, header: 'Código do Técnico', visible: true, field: 'fkIdVendedor', tipo: "string", width: 220 },
    { id: 5, header: 'Nome do Técnico', visible: true, field: 'tabven.nome', tipo: "string", width: 220 },
    { id: 6, header: 'Departamento', visible: true, field: 'departamento.nome', tipo: "string", width: 220 },
    { id: 7, header: 'Situação', visible: true, field: 'bloqueado', tipo: "string", width: 220 },
    { id: 8, header: 'Função', visible: true, field: 'funcao', tipo: "string", width: 220 },
    { id: 9, header: 'Email', visible: true, field: 'email', tipo: "string", width: 220 },
    { id: 10, header: 'Especialidade', visible: true, field: 'especialidade', tipo: "string", width: 220 },
  ];

  _cmbFiltrarPor = [
    { value: FiltroConst.USUARIO_CODIGO_TECNICO, texto: 'Técnico' },
    { value: FiltroConst.USUARIO_CODIGO_USUARIO, texto: 'Usuário' },
    { value: FiltroConst.USUARIO_LOGIN_USUARIO, texto: 'Login Usuário' },
    { value: FiltroConst.USUARIO_ID_DEPARTAMENTO, texto: 'Departamento' },
    { value: FiltroConst.USUARIO_EQUIPE, texto: 'Equipe' },
    { value: FiltroConst.USUARIO_CODIGO_FUNCAO, texto: 'Função' },
    { value: FiltroConst.ESPECIALIDADE_TECNICO_DESCRICAO, texto: "Especialidade" }
  ];

  _cmbSituacao = [
    { value: '', texto: 'Todos' },
    { value: 'N', texto: 'Ativos' },
    { value: 'S', texto: 'Inativos' }
  ];

  _gdDados: any[] | null = [];
  cmbArrayDados: string | null = null;
  arrayDados: any | null = null;
  cmbSituacao: string | null = '';
  quantidadeRegistro: number = 0;
  cmbFiltrarPor: string = '';
  txtProcurarPor: string = '';
  isLoading = false;
  limiteQuantidade: number = 100;
  getUsuarioStorageService: Usuario = new Usuario();
  buscaPorLogin: boolean = false;
  cardName: string = 'listagem-usuario';


  constructor(
    private _departamentoService: DepartamentoService,
    private _equipeService: EquipeService,
    private _tabvenService: TabVenService,
    private _usuarioService: UsuarioService,
    private _funcaoService: FuncaoService,
    private _especialidadeService: EspecialidadeTecnicoService,
    private _usuarioFiltroService: UsuarioFiltroService,
    private _home: HomeComponent,
    private _usuarioStorageService: UsuarioStorageService,
    private _notificationService: NotificationService,
    private _cardManagerService:CardmanagerService
  ) {}

  async open() {
    this.getUsuarioStorageService = this._usuarioStorageService.get();
    await this.selecionarFiltroPadraoDoUsuario();
    this.visible = true;
  }

  closed() {
    this.visible = false;
  }

  setVisibleColumns(colunaId: number) {
    this.colunas.every(coluna => {
      if (coluna.id == colunaId) {
        coluna.visible == true ? coluna.visible = false : coluna.visible = true;
        return false;
      } else return true;
    });
  }

  getValue(obj: any, field: string): string {
    if (field.indexOf(".") == -1){

      if(field == "bloqueado") {

        if( obj[field] == "N"){
          return 'Ativo';
        }
      return "Inativo";
      }
    }

    const properties = field.split('.');
    return properties.reduce((prev, curr) => prev ? prev[curr] : undefined, obj);
  }

  showConfiguracao() {
    this.customize = !this.customize;
  }

  private async listarDepartamentos() {
    return await this._departamentoService.listarDepartamento();
  }

  private async listarEquipes() {
    const equipes = await this._equipeService.listarEquipes([]) || [];

    let equipefiltro: any = equipes.map((obj: any) => ({ "nome": obj.descricao, "id": obj.id }))
    return equipefiltro;
  }

  private async listarTecnicos() {
    const tecnicoFiltro = new Array(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, "null"));
    const tecnico = await this._tabvenService.listarTecnicosAtivo(tecnicoFiltro) || [];
    let tecnicoResult: any = tecnico.map((obj: any) => ({ "nome": obj.nome, "id": obj.codigo }))
    return tecnicoResult;
  }

  private async listarUsuario() {
    return await this._usuarioService.listarUsuario([]);
  }

  private async listarFuncao() {
    return await this._funcaoService.listarFuncao([]) || [];
  }

  private async listarEspecialidade() {
    const especialidade = await this._especialidadeService.listarEspecialidade([]) || [];
    let especialidadefiltro: any = especialidade.map((obj: any) => ({ "nome": obj.descricao, "id": obj.id }))
    return especialidadefiltro;
  }

  private async selecionarFiltroPadraoDoUsuario() {

    if (this.getUsuarioStorageService.filtros) {
      this.getUsuarioStorageService.filtros.forEach(filtro => {
        this.definirFiltroSalvo(filtro);
      });
    }
    this.alterarSelecaoFiltro();
  }

  private definirFiltroSalvo(filtro: UsuarioFiltro) {

    if (filtro.nomeTela === UsuarioFiltro.TELA_LISTAGEM_USUARIO && filtro.nomeFiltro === UsuarioFiltro.SITUACAO) {
      this.cmbSituacao = filtro.valorFiltro;
    }

    if (filtro.nomeTela === UsuarioFiltro.TELA_LISTAGEM_USUARIO && filtro.nomeFiltro === UsuarioFiltro.FILTRAR_POR) {
      this.cmbFiltrarPor = filtro.valorSelecionado;
      this.cmbArrayDados = filtro.valorFiltro == 'null' ? '' : filtro.valorFiltro;
    }

  }

  public async listar() {
    const filtro = new Array();

    if (this.cmbArrayDados && this.cmbFiltrarPor) {
      filtro.push(new Filtro(this.cmbFiltrarPor, this.cmbArrayDados || ''));
    }

    if (this.cmbSituacao) {
      filtro.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, this.cmbSituacao));
    }

    this._gdDados = await this._usuarioService.listarUsuario(filtro, this.limiteQuantidade);
    this.quantidadeRegistro = this._gdDados ? this._gdDados.length : 0;

    this.salvarFiltroUsuario();
  }

  private async salvarFiltroUsuario() {
    let usuarioFiltro = new UsuarioFiltro();
    usuarioFiltro.fkIdWebUsuario = this.getUsuarioStorageService.id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_USUARIO;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR;
    usuarioFiltro.valorFiltro = this.cmbFiltrarPor + UsuarioFiltro.SEPARADOR_VALORES + this.cmbArrayDados;
    await this._usuarioFiltroService.salvar(usuarioFiltro);

    usuarioFiltro = new UsuarioFiltro();
    usuarioFiltro.fkIdWebUsuario = this.getUsuarioStorageService.id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_USUARIO;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.SITUACAO;
    usuarioFiltro.valorFiltro = this.cmbSituacao + UsuarioFiltro.SEPARADOR_VALORES + this.cmbSituacao;
    await this._usuarioFiltroService.salvar(usuarioFiltro);

    const newFiltro = new Array(new Filtro(FiltroConst.USUARIO_FILTRO_ID_USUARIO, this.getUsuarioStorageService.id.toString()));

    const res = await this._usuarioFiltroService.listarUsuariosFiltrados(newFiltro);

    if (res) {
      this.getUsuarioStorageService.filtros = res.data.body;
      this._usuarioStorageService.set(this.getUsuarioStorageService);
    }
  }

  public async alterarSelecaoFiltro() {
    this.buscaPorLogin = false;

    switch (this.cmbFiltrarPor) {

      case FiltroConst.USUARIO_ID_DEPARTAMENTO:
        this.arrayDados = await this.listarDepartamentos();
        break;
      case FiltroConst.USUARIO_EQUIPE:
        this.arrayDados = await this.listarEquipes();
        break;
      case FiltroConst.USUARIO_CODIGO_TECNICO:
        this.arrayDados = await this.listarTecnicos();
        break;
      case FiltroConst.USUARIO_CODIGO_USUARIO:
        this.arrayDados = await this.listarUsuario();
        break;
      case FiltroConst.USUARIO_CODIGO_FUNCAO:
        this.arrayDados = await this.listarFuncao();
        break;
      case FiltroConst.ESPECIALIDADE_TECNICO_DESCRICAO:
        this.arrayDados = await this.listarEspecialidade();
        break;
      case FiltroConst.USUARIO_LOGIN_USUARIO:
        this.cmbArrayDados = null;
        this.buscaPorLogin = true;
        break;
    }
  }

  public async alterar(id: number) {

    const permissaoAlterarOutros = PermissionUtil.hasPermission(this.getUsuarioStorageService.permissoes, 'Usuario', 'alterarOutros');
    const permissaoAlterar = PermissionUtil.hasPermission(this.getUsuarioStorageService.permissoes, 'Usuario', 'alterar');

    if (!permissaoAlterar && this.getUsuarioStorageService.id == id) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Você não possui permissão para alterar o seu usuário");
      return;
    }

    if (!permissaoAlterarOutros && this.getUsuarioStorageService.id != id) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Você não possui permissão para alterar outros usuário");
      return;
    }

    await this._home.novoUsuario.open();
    await this._home.novoUsuario.alterarRegistro(id, (listar: boolean) => {
      if(listar){
        this.listar();
      }
    });
  }

  public async visualizarUsuario(id: number) {
    await this._home.novoUsuario.open();
    await this._home.novoUsuario.alterarRegistro(id, () => {}, true);
  }


  exportarListagemParaXLS() {
    let colunaSelecionada: Array<any> = Array();
    let arrayDados: Array<any> = new Array();

    this.colunas.forEach(coluna => {
      if (coluna.visible) {
        colunaSelecionada.push(coluna);
      }
    });

    this._gdDados?.forEach(dados => {
      let row = "";
      this.colunas.forEach(coluna => {
        if (coluna.visible) {
          row += this.getValue(dados, coluna.field) + "#|#"
        }
      })
      arrayDados.push(row)
    });

    ExportaGrid.exportarListagemParaXLS(colunaSelecionada, arrayDados, "ListagemUsuario.xls", "Listagem de Usuário");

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
