import { Component, OnInit, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Ordprev } from 'src/app/model/sgps/ordprev';
import { TipoPrazoPrevisao } from 'src/app/model/web/tipo-prazo-previsao';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { FeriadoService } from 'src/app/service/web/feriado.service';
import { OrdPrevService } from 'src/app/service/web/ordprev.service';
import { TipoPrazoPrevisaoService } from 'src/app/service/web/tipo-prazo-previsao.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { PermissionUtil } from 'src/app/util/permission-util';

@Component({
  selector: 'app-tela-cadastro-listagem-ordem-servico-previsao',
  templateUrl: './tela-cadastro-listagem-ordem-servico-previsao.component.html',
  styleUrls: ['./tela-cadastro-listagem-ordem-servico-previsao.component.scss']
})
export class TelaCadastroListagemOrdemServicoPrevisaoComponent implements OnInit {

  @ViewChild('modal') modal!: ModalBasicComponent;

  ordprev = new Ordprev();

  isNovoRegistro: boolean = false;
  criarNovo: boolean = true;
  apenasVisualizar: boolean = false;
  imgExcluir: boolean = false;
  imgeditar: boolean = false;
  previsaoEntregaOSExcluir: boolean = false;
  previsaoEntregaOSAlterar: boolean = false;
  ordemServicoPrevisaoAlterar: boolean = false

  _cmbFiltrarPorArray: any = ([
    { value: FiltroConst.ORDPREV_TECNICO, label: "Técnico" },
    { value: FiltroConst.ORDPREV_JUSTIFICAT, label: "Justificativa" }]);
  _gdPrevisao = new Array();
  feriados = new Array();

  _cmbFiltrarPor = this._cmbFiltrarPorArray.map(
    (filtro: any) => new Option(`${filtro.label}`, filtro.value)
  );

  codord: number = 0;

  cmbFiltrarPor: string = "";
  txtProcurarPor: string = "";
  txtCodord: string = "";
  txtUsuario: string = "";
  txtDiasPrevisao: string = "";
  dtPrevisao: string = "";
  txtJustificativa: string = "";
  tipoPrazoPermitidomanipilar: string = "";
  lblAlertaDataPrevisao: string = "";

  constructor(private _notificationService: NotificationService,
    private _ordPrevService: OrdPrevService,
    private _usuarioStorageService: UsuarioStorageService,
    private _tipoPrazoPrevisaoService: TipoPrazoPrevisaoService,
    private _feriadoService: FeriadoService,
    private _cardManagerService: CardmanagerService) { }

  ngOnInit() { }

  open() {
    this.modal.show();
    this.buscarTipoPrazoPrevisao(true);
    this.listarferiados();
    this.listar(this.codord);
    this.previsaoEntregaOSExcluir = PermissionUtil.hasPermission(this._usuarioStorageService.get().permissoes, 'PrevisaoEntregaOS', 'excluir');
    this.previsaoEntregaOSAlterar = PermissionUtil.hasPermission(this._usuarioStorageService.get().permissoes, 'PrevisaoEntregaOS', 'alterar');
    this.ordemServicoPrevisaoAlterar = PermissionUtil.hasPermission(this._usuarioStorageService.get().permissoes, 'OrdemDeServicoPrevisao', 'alterar');
    this._cardManagerService.addCard("modalCadastroListagemOrdemServicoPrevisao");
  }

  onClose() {
    this.limparCampos();
    this.modal.hide()
    this._cardManagerService.removeCard("modalCadastroListagemOrdemServicoPrevisao");
  }

  private limparCampos(){
    this.txtProcurarPor = "";
    this.txtCodord = "";
    this.txtUsuario = "";
    this.txtDiasPrevisao = "";
    this.dtPrevisao = "";
    this.txtJustificativa = "";
    this.tipoPrazoPermitidomanipilar = "";
    this.lblAlertaDataPrevisao = "";
    this.isNovoRegistro = false;
  }

  mostrarCadastro(criarNovo: Boolean = true, forcarAbrir: Boolean = false) {

    this.isNovoRegistro = this.isNovoRegistro ? false : true;

    if (criarNovo) {
      this.criarNovoRegistro();
    }
  }

  private criarNovoRegistro() {
    this.ordprev = new Ordprev();
    this.txtDiasPrevisao = ""
    this.lblAlertaDataPrevisao = ""
    this.ordprev.codord = this.codord;
    this.ordprev.usuario = this._usuarioStorageService.get().tabven.nome;
    this.txtCodord = this.codord.toString();
    this.txtUsuario = this.ordprev.usuario;
    this.txtJustificativa = "";

    this.criarNovo = true
  }

  private async buscarTipoPrazoPrevisao(listarPermitirExcluir: boolean = false) {
    let filtros = new Array();
    let filtro = new Filtro(FiltroConst.TIPO_PRAZO_ENTREGA_CLIENTE, "");
    filtros.push(filtro);


    try {
      let res = await this._tipoPrazoPrevisaoService.localizar(filtros);
      if (!listarPermitirExcluir) {

        if (AmfUtil.validarResponse(res)) {
          this.ordprev.justificat = this.txtJustificativa.toString();
          this.ordprev.fkTipPrazo = Object.assign(new TipoPrazoPrevisao(), res.data.body).id;
          if(!this.ordprev.dataversao){
            this.ordprev.dataversao = DateField.dateFormat("dd/mm/yyyy",this.dtPrevisao)
          }else{
            this.ordprev.dataversao = this.dtPrevisao
          }

          let resOrdprev = await this._ordPrevService.salvar(this.ordprev)

          if (AmfUtil.validarResponse(resOrdprev)) {
            this.ordprev = new Ordprev();
            this.mostrarCadastro();
            this.listar(this.codord);
          }
        }
      } else {
        if (AmfUtil.validarResponse(res)) {
          this.tipoPrazoPermitidomanipilar = Object.assign(new TipoPrazoPrevisao, res.data.body).nome;
        }
      }
    } catch (error: any) {
      console.log(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  salvar() {
    if (this.dtPrevisao == "") {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Data de previsão é campo obrigatório.");
      return;
    }

    this.buscarTipoPrazoPrevisao();
  }

  async listar(codord: number = this.codord) {
    this.codord = codord;

    let filtros = new Array(new Filtro(FiltroConst.ORDPREV_CODORD, codord.toString()));
    if (this.txtProcurarPor != "") {
      let filtroGeral = new Filtro(this.cmbFiltrarPor.toString(), this.txtProcurarPor.toString());
      filtros.push(filtroGeral);
    }

    try {
      let res = await this._ordPrevService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._gdPrevisao = res.data.body;
        this._gdPrevisao = [... this._gdPrevisao];
      }
    } catch (error: any) {
      console.error(error.message);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarferiados() {
    try {
      let res = await this._feriadoService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        this.feriados = res.data.body;
      }
    } catch (error: any) {
      console.error(error.message);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private ehFeriado(data: Date) {
    let dataConvertida = DateField.dateToString(data, "YYYY/MM/DD");
    for (let i = 0; i < this.feriados.length; i++) {
      if (dataConvertida == this.feriados[i].data) {
        return true;
      }
    }
    return false;
  }

  async excluirRegistro(ordprev: any) {
    try {
      let res = await this._ordPrevService.excluir(ordprev);
      if (AmfUtil.validarResponse(res)) {
        this.listar(this.codord);
      }
    } catch (error: any) {
      console.error(error.message);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async editarRegistro(ordprev: Ordprev) {
    this.mostrarCadastro(false, false);
    this.ordprev = ordprev;
    this.txtCodord = ordprev.codord.toString();
    this.txtUsuario = ordprev.usuario;
    this.txtJustificativa = ordprev.justificat;
    this.dtPrevisao = DateField.dateToString(new Date(ordprev.dataversao), "YYYY-MM-DD") || '';
    this.criarNovo = false;
  }

  somarDiasDataPrevisao() {
    let dataAtual = new Date();
    dataAtual.setDate(dataAtual.getDate() + Number(this.txtDiasPrevisao));
    let dataPrevisao: Date = dataAtual;

    this.lblAlertaDataPrevisao = "";

    if (dataPrevisao.getDate() == 6) {
      this.lblAlertaDataPrevisao = "A data prevista é sábado";
    }

    if (dataPrevisao.getDate() == 0) {
      this.lblAlertaDataPrevisao = "A data prevista é domingo";
    }

    if (this.ehFeriado(dataPrevisao)) {
      this.lblAlertaDataPrevisao = "A data prevista é feriado";
    }
    this.dtPrevisao = DateField.dateToString(dataPrevisao, "yyyy-MM-dd") || '';
  }

}
