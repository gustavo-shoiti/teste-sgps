import { Component, HostListener } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AgendamentoRapido } from 'src/app/model/web/agendamento-rapido';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AgendamentoRapidoService } from 'src/app/service/web/agendamento-rapido.service';
import { AtividadeGeralService } from 'src/app/service/web/atividade-geral.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';

@Component({
  selector: 'app-agendamentos-rapidos',
  templateUrl: './agendamentos-rapidos.component.html',
  styleUrls: ['./agendamentos-rapidos.component.scss']
})
export class AgendamentosRapidosComponent {

  rows = [{ codigo: 123, atividade: "teste", letra: "A" }]
  filtros = []
  _cmbAtividadeGeral = []
  _gdAgendamentoRapido = Array<AgendamentoRapido>()
  _cmbFiltroAgendamentoRapido = [{ label: "Tipo de agendamento", value: "tipoAgendamento" }]

  visible = false
  vbNovoAgendamentoRapido = false

  cmbFiltroAgendamentoRapido = null || ""
  txtFiltroDescricao = null || ""
  cmbAtividadeGeral = null || ""
  txtCodigo = null || ""
  cpCor = '#66ff00'
  txtHexaCor = null || ""
  txtLetra = null || ""

  agendamentoRapido: AgendamentoRapido = new AgendamentoRapido();

  alturaTabela = "calc(90vh - 190px)"

  usuario = new Usuario
  cardName: string = "agendamentos-rapidos"

  constructor(_usuarioStorageService: UsuarioStorageService,
    private _atividadeGeralService: AtividadeGeralService,
    private _notificationService: NotificationService,
    private _agendamentoRapidoService: AgendamentoRapidoService,
    private _alertService: AlertService,
    private _cardManagerService: CardmanagerService
  ) {
    this.usuario = _usuarioStorageService.get()
  }

  open() {
    this.visible = true
    this.listarAtividadeGeral()
    this.listarAgendamentoRapido()
  }

  closed() {
    this.visible = false;
    this.limpar();
    this._gdAgendamentoRapido = []
  }

  excluirAgendamentoRapido(row: any) {
    this._alertService.question(AlertConst.TITLE_ATENCAO, "Deseja excluir o agendamento rápido '" + row.atividadeGeral.nome + "'?", () => {
      this.confirmaExcluirAgendamentoRapido(row.id)
    })
  }

  private async confirmaExcluirAgendamentoRapido(id: number) {
    try {
      let res = await this._agendamentoRapidoService.excluir(id)
      if (AmfUtil.validarResponse(res)) {
        this.listarAgendamentoRapido();
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error)
    }
  }

  async listarAtividadeGeral() {
    let filtro = new Array(new Filtro(FiltroConst.TIPO_AGENDAMENTO_TECNICO_FKIDDEPARTAMENTO, this.usuario.fkIdDepartamento.toString()))
    try {

      let res = await this._atividadeGeralService.listar(filtro)
      if (AmfUtil.validarResponse(res)) {

        this._cmbAtividadeGeral = res.data.body.map((obj: any) => ({ 'label': obj.nome, "value": obj.id }))
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error)
    }
  }

  async listarAgendamentoRapido() {
    let filtros = new Array(new Filtro(FiltroConst.AGENDAMENTO_RAPIDO_USUARIO, this.usuario.id.toString()), new Filtro(FiltroConst.AGENDAMENTO_RAPIDO_DEPARTAMENTO, this.usuario.departamento.id.toString()))
    if (this.cmbFiltroAgendamentoRapido) {
      if (this.txtFiltroDescricao) {
        filtros.push(new Filtro(FiltroConst.AGENDAMENTO_RAPIDO_TIPO_NOME, this.txtFiltroDescricao))
        this.listarAgendamentos(await this._agendamentoRapidoService.localizar(filtros))
        return
      }
    }
    this.listarAgendamentos(await this._agendamentoRapidoService.listar(filtros))
  }

  private listarAgendamentos(res: any) {
    try {
      if (AmfUtil.validarResponse(res)) {
        this._gdAgendamentoRapido = Object.assign(new Array(), res.data.body)
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error)
    }
  }

  mostrarHexaDecimalCor_changeHandler(value: any) {
    let hexa: string = value || ""
    this.txtHexaCor = hexa.replace("#", "")
  }

  mostrarCamposCadastro() {
    this.vbNovoAgendamentoRapido = !this.vbNovoAgendamentoRapido
    if (this.vbNovoAgendamentoRapido) {
      this.limpar()
      this.alturaTabela = "calc(90vh - 338px )"
    } else {
      this.alturaTabela = "calc(90vh - 190px)"
    }
  }

  cmbFiltroAgendamentoRapido_changeHandler() {
    if (this.cmbFiltroAgendamentoRapido) {
      this.listarAgendamentoRapido();
    }
  }

  async salvarAgendamentoRapido() {
    if (!this.cmbAtividadeGeral || !this.txtLetra) {
      return;
    }

    if (!this.txtHexaCor || !this.txtHexaCor) {
      this._notificationService.warning(AlertConst.TITLE_WARNING, "O Campo cor deve ser preencido!")
      return;
    }

    this.agendamentoRapido.id = Number(this.txtCodigo);
    this.agendamentoRapido.fkIdWebAtividadeGeral = Number(this.cmbAtividadeGeral);
    this.agendamentoRapido.fkIdUsuario = this.usuario.id;
    this.agendamentoRapido.cor = this.txtHexaCor;
    this.agendamentoRapido.letra = this.txtLetra.toLocaleUpperCase();
    this.agendamentoRapido.fkidDepartamento = this.usuario.departamento.id;

    try {
      let res = await this._agendamentoRapidoService.salvar(this.agendamentoRapido)
      if (AmfUtil.validarResponse(res)) {
        this.mostrarCamposCadastro();
        this.listarAgendamentoRapido();
        this.limpar()
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error)
    }
  }

  alterarAgendamentoRapido(row: any) {
    this.vbNovoAgendamentoRapido = true;
    this.agendamentoRapido = row as AgendamentoRapido
    this.txtCodigo = this.agendamentoRapido.id.toString();
    this.txtHexaCor = this.agendamentoRapido.cor;
    this.txtLetra = this.agendamentoRapido.letra.toLocaleUpperCase();
    this.cmbAtividadeGeral = this.agendamentoRapido.fkIdWebAtividadeGeral.toString()
  }

  onInputKeyPress(event: KeyboardEvent) {
    if (/\d/.test(event.key)) {
      event.preventDefault();
    }
  }

  private limpar() {
    this.agendamentoRapido = new AgendamentoRapido();
    this.cmbFiltroAgendamentoRapido = ""
    this.txtFiltroDescricao = ""
    this.cmbAtividadeGeral = ""
    this.txtCodigo = ""
    this.cpCor = '#66ff00'
    this.txtHexaCor = ""
    this.txtLetra = ""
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
