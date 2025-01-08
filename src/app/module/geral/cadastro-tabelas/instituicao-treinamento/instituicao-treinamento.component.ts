import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { InstituicaoTreinamento } from 'src/app/model/web/instituicao-treinamento';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { InstituicaoTreinamentoService } from 'src/app/service/web/instituicao-treinamento.service';

@Component({
  selector: 'app-instituicao-treinamento',
  templateUrl: './instituicao-treinamento.component.html',
  styleUrls: ['./instituicao-treinamento.component.scss']
})
export class InstituicaoTreinamentoComponent {
  visible: boolean = false;
  _cmbFiltrarPor = [
    { value: FiltroConst.INSTITUICAO_TREINAMENTO_ID, label: "Código", tipo: "P" },
    { value: FiltroConst.INSTITUICAO_TREINAMENTO_NOME, label: "Nome", tipo: "P" }
  ]

  @Output() instituicaoAtualizada = new EventEmitter<void>();

  _gdRegistro: InstituicaoTreinamento[] = [];
  _gdRegistroFiltrados: InstituicaoTreinamento[] = [];
  cmbFiltrarPor = "";
  txtProcurarPor: string = "";
  cadastro: boolean = false;
  planejado: boolean = true;
  id: number = 0;
  nome: string = '';
  cardName: string = "instituicao-treinamento"

  constructor(
    private _instituicaoTreinamento: InstituicaoTreinamentoService,
    private _alertService: AlertService,
    private _cardManagerService: CardmanagerService
  ) {}

  open() {
    this.visible = true;
    this.listar();
  }

  closed() {
    this.visible = false;
    this._gdRegistro = [];
    this._gdRegistroFiltrados = [];
  }

  async salvar() {
    const planejado = this.planejado ? 'S' : 'N';
    const newObj = new InstituicaoTreinamento(this.id, this.nome, planejado);
    await this._instituicaoTreinamento.salvar(newObj);
    this.limparCadastro();
    this.cadastro = false;

    this.instituicaoAtualizada.emit();
    await this.listar();

  }

  private limparCadastro() {
    this.planejado = true;
    this.id = 0;
    this.nome = '';
  }

  changeCheck() {
    this.planejado = !this.planejado;
  }

  private async listar() {
    const filtro = new Array(new Filtro( this.cmbFiltrarPor, this.txtProcurarPor));
    this._gdRegistro = await this._instituicaoTreinamento.listar(filtro);
    this.pesquisar();
  }

  pesquisar() {
    this._gdRegistroFiltrados = this._gdRegistro;
    if (this.cmbFiltrarPor == FiltroConst.INSTITUICAO_TREINAMENTO_ID) {
      this._gdRegistroFiltrados = this._gdRegistro.filter(r => (r.id.toString() ?? '').indexOf(this.txtProcurarPor.toString()) >= 0);
    } else {
      this._gdRegistroFiltrados = this._gdRegistro.filter(r => (r.nome ?? '').toLowerCase().indexOf(this.txtProcurarPor.toLowerCase()) >= 0);
    }
  }

  excluir(obj: InstituicaoTreinamento) {
    const messagem = `Deseja realmente excluir a Instituição de treinamento ${obj.id} - ${obj.nome}`;

    this._alertService.questionYesNo(
      NotificationConst.TITLE_ATENCAO,
      messagem,
      () => this.excluirConfirmado(obj),
      () => {}
    );
  }

  private async excluirConfirmado(obj: InstituicaoTreinamento) {
    await this._instituicaoTreinamento.excluir(obj.id);
    await this.listar();
  }

  mostrarCadastro() {
    this.cadastro = this.cadastro ? false : true;
    this.limparCadastro();
  }

  alterar(obj: InstituicaoTreinamento) {
    const planejado = obj.interno == 'S' ? true : false;
    this.planejado = planejado;
    this.id = obj.id;
    this.nome = obj.nome;
    this.cadastro = true;
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.visible && this._cardManagerService.getLastCard() === this.cardName)
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.closed();
        return;
      }
  }

  onClose() {
    this._cardManagerService.removeCard(this.cardName);
    this.visible = false;
    this._gdRegistro = [];
    this._gdRegistroFiltrados = [];
    this.limparCadastro();
  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
