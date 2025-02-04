import { Component, EventEmitter, HostListener, Output, ViewChild } from '@angular/core';
import { ModalListagemClientePesquisaComponent } from 'src/app/component/modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Pessoa } from 'src/app/model/web/pessoa';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { FuncaoService } from 'src/app/service/web/funcao.service';
import { PessoaService } from 'src/app/service/web/pessoa.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';

@Component({
  selector: 'app-pessoas',
  templateUrl: './pessoas.component.html',
  styleUrls: ['./pessoas.component.scss']
})
export class PessoasComponent {

  @Output() pessoaAtualizado = new EventEmitter<void>();
  @ViewChild('modalListagem') modalListagem!: ModalListagemClientePesquisaComponent;

  filtroPessoa = [
    { value: FiltroConst.PESSOA_ID, label: "Código" },
    { value: FiltroConst.PESSOA_NOME, label: "Nome" },
    { value: FiltroConst.PESSOA_CODCLI, label: "Código do cliente" }
  ]

  filtroSelecionado: string = "";
  visible = false;
  cadastro: boolean = false;
  cmbFiltroPessoa: string = '';
  txtFiltroDescricao: string = '';
  _gdPessoa: Pessoa[] = []
  _cmbUsuario: Usuario[] | null = null;
  usuarioSG: boolean = false;
  txtCodigoPessoa: number = 0;
  txtEmail: string = '';
  txtClienteCadCli: number | null = null;
  txtClienteFantasia: string = '';
  txtnome: string = '';
  txtCargo: string = '';
  _gdPessoaFiltrado: Pessoa[] = [];
  txtProcurarPor: string = '';
  cmbUsuario: Usuario | null = null;
  cardName: string = "pessoas"

  constructor(
    private _pessoasService: PessoaService,
    private _usuarioService: UsuarioService,
    private _alertService: AlertService,
    private _funcaoService: FuncaoService,
    private _cardManagerService: CardmanagerService
  ) {
    this.listarPessoa();
    this.listarUsuario();
  }

  open() {
    this.visible = true;
  }

  closed() {
    this.visible = false;
  }

  mostrarCadastro() {
    this.cadastro = !this.cadastro;
    this.limparCampos();
  }


  async salvarPessoa() {
    if (!this.validaCampos()) {
      this._alertService.message(AlertConst.TITLE_DEFAULT, "Preencha o campo de Cliente, Nome Fantasia e Nome.")
      return;
    }

    const pessoa = new Pessoa();

    pessoa.id = this.txtCodigoPessoa;
    pessoa.fkcodclicadcli = this.txtCodigoPessoa;
    pessoa.nomefanCadcli = this.txtClienteFantasia;

    if (this.usuarioSG) {
      this.cmbUsuario = new Usuario();
      this.cmbUsuario.nome = pessoa.nome;
      this.cmbUsuario.id = pessoa.fkIdUsuario;
    } else {
      pessoa.nome = this.txtnome;
      pessoa.cargo = this.txtCargo;
      pessoa.email = this.txtEmail;
    }

    pessoa.fkcodclicadcli = Number(this.txtClienteCadCli);

    await this._pessoasService.salvar(pessoa);
    await this.listarPessoa();
    this.pessoaAtualizado.emit();
    this.cadastro = false;
    this.limparCampos();
  }


  validaCampos() {

    return (this.txtnome || (this.cmbUsuario?.nome && this.cmbUsuario?.id)) &&
      this.txtClienteFantasia &&
      this.txtClienteCadCli;
  }


  private async listarPessoa() {
    const filtro = new Array(new Filtro(this.cmbFiltroPessoa, this.txtFiltroDescricao));
    this._gdPessoa = (await this._pessoasService.listar(filtro)).data.body;
    this.filtrarPessoas();
  }

  private async listarUsuario() {
    const filtro = new Array(new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
    this._cmbUsuario = await this._usuarioService.listarUsuario(filtro);
  }

  public async alterarPessoa(obj: Pessoa) {

    this.usuarioSG = obj.fkcodclicadcli == 10182; //Verifica se a empresa é SG Sistemas

    if (this.usuarioSG) {
      const usuario = await this.localizarUsuario(obj.fkIdUsuario);
      this.cmbUsuario = usuario;
      this.txtEmail = usuario.email;
      this.txtCargo = await this.localizarCargo(usuario.fkIdWebFuncao);
    } else {
      this.txtnome = obj.nome;
      this.txtEmail = obj.email;
      this.txtCargo = obj.cargo;
    }

    this.txtCodigoPessoa = obj.id;
    this.txtClienteCadCli = obj.fkcodclicadcli != 0 ? obj.fkcodclicadcli : null;
    this.txtClienteFantasia = obj.nomefanCadcli ?? "";

    this.cadastro = true;
  }

  public pesquisa() {
    this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CODIGO;
    this.modalListagem.textoFiltro = this.txtClienteCadCli ? this.txtClienteCadCli.toString() : '';
    this.modalListagem.loadClienteService();
    this.modalListagem.open();
  }

  public onCloseModal() {
    const dados = this.modalListagem.afterBuscar;
    this.txtClienteFantasia = dados.coluna3;
    this.txtClienteCadCli = dados.coluna2;
    this.usuarioSG = this.txtClienteCadCli == 10182;
  }

  private limparCampos() {
    this.txtCodigoPessoa = 0;
    this.txtnome = "";
    this.txtEmail = "";
    this.txtCargo = "";
    this.txtClienteCadCli = null;
    this.txtClienteFantasia = "";
    this.usuarioSG = false;
    this.cmbUsuario = new Usuario();
  }

  public excluir(obj: Pessoa) {
    const messagem = `Deseja realmente excluir a Pessoa ${obj.id} - ${obj.nome}`;
    this._alertService.questionYesNo(
      AlertConst.TITLE_ATENCAO,
      messagem,
      () => this.excluirConfirmado(obj),
      () => {}
    );
  }

  private async excluirConfirmado(obj: Pessoa) {
    await this._pessoasService.excluir(obj.id);
    await this.listarPessoa();
  }

  public filtrarPessoas() {
    this._gdPessoaFiltrado = this._gdPessoa;
    if (this.filtroSelecionado == FiltroConst.PESSOA_ID) {
      this._gdPessoaFiltrado = this._gdPessoa.filter(r => (r.id.toString() ?? '').indexOf(this.txtProcurarPor.toString()) >= 0);
    }

    else if (this.filtroSelecionado == FiltroConst.PESSOA_CODCLI) {
      this._gdPessoaFiltrado = this._gdPessoa.filter(r => (r.fkcodclicadcli ? r.fkcodclicadcli.toString(): '').indexOf(this.txtProcurarPor.toString()) >= 0);
    }

    else {
      this._gdPessoaFiltrado = this._gdPessoa.filter(r => (r.nome ?? '').toLowerCase().indexOf(this.txtProcurarPor.toLowerCase()) >= 0);
    }
  }

  private async localizarUsuario(id: number): Promise<Usuario> {
    const usuario = await this._usuarioService.localizarUsuario(id);
    return usuario || new Usuario();
  }


  private async localizarCargo(id: number): Promise<string> {
    const funcao = await this._funcaoService.localizarFuncao(id);
    return funcao?.nome || "";
  }

  public buscaInfousuario() {
    this.txtCargo = this.cmbUsuario?.funcao ?? '';
    this.txtEmail = this.cmbUsuario?.email ?? '';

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
