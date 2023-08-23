import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';
import { TableUtil } from 'src/app/util/table-util';

@Component({
  selector: 'app-tela-cadastro-listagem-os-vinculada',
  templateUrl: './tela-cadastro-listagem-os-vinculada.component.html',
  styleUrls: ['./tela-cadastro-listagem-os-vinculada.component.scss']
})
export class TelaCadastroListagemOsVinculadaComponent implements OnInit {

  @ViewChild('modal') modal!: ModalBasicComponent;
  _tableConfig = TableUtil.getConfig();

  txtVinculo: string = "";
  txtNumConsulta: string = "";
  txtNumDependente: string = "";
  txtNumeroOS: string = "";

  ordemServico: OrdemServico = new OrdemServico;

  apenasVisualizar: boolean = false;
  adicionado: Boolean = false;
  existePrincipal: Boolean = false;

  _gdDados: any[] = [];
  _gdosVinculada = new Array();

  callback!: Function;
  callbackBtn!: Function;

  constructor(private _notificationService: NotificationService,
    private _ordemServicoService: OrdemServicoService,
    private _alertService: AlertService) { }

  ngOnInit() {
  }

  open(callback?: any, callbackbtn?: any) {
    this.callback = callback;
    this.callbackBtn = callbackbtn;
    this.txtVinculo = "Vincular O.S " + (this.ordemServico ? this.ordemServico.id : 0) + " a O.S:";
    this.listar();
    this.modal.show();
  }

  hide() {
    this.modal.hide();
  }

  onGetMessages() {
    return TableUtil.getMessagesDefault();
  }

  private async listar() {
    if (this.ordemServico) {
      try {
        let res = await this._ordemServicoService.listarOSVinculada(this.ordemServico.id, this.ordemServico.cliente.sgscli.empresa);
        if (AmfUtil.validarResponse(res)) {

          this._gdDados = res.data.body['dados'];

          this._gdosVinculada = new Array();

          let vinculo = new Array();
          let numeroConsulta: number = 0;
          let numeroDependente: number = 0;

          this._gdDados.forEach((os: any) => {
            if (vinculo.indexOf(os.id) == -1) {
              this._gdosVinculada.push(os);
              vinculo.push(os.id);

              if (os.vinculoOS == "Principal") {
                numeroConsulta++;
              } else {
                numeroDependente++;
              }
            }
          });

          this.txtNumConsulta = numeroConsulta.toString();
          this.txtNumDependente = numeroDependente.toString();

          let btnVincularOS = "C " + numeroConsulta.toString() + "  D " + numeroDependente.toString();

          this.callbackBtn(btnVincularOS)

        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  async pesquisarOS() {
    if (this.txtNumeroOS == '') {
      this._notificationService.warning(NotificationConst.TITLE_WARNING, "Insira uma O.S!");
      return;
    }

    if (!this.ordemServico) {
      this._notificationService.warning(NotificationConst.TITLE_WARNING, "Não existe O.S para ser vinculada!!");
      return;
    }

    this._gdosVinculada.forEach(os => {
      if (os.id == Number(this.txtNumeroOS)) {
        this.adicionado = true
      }
      if (os.vinculoOS == "Principal") {
        this.existePrincipal = true;
      }
    });

    if (this.adicionado) {
      this.adicionado = false;
      this._notificationService.warning(NotificationConst.TITLE_WARNING, "O.S já adicionada!");
      return;
    }

    if (this.existePrincipal) {
      this.existePrincipal = false;
      this._notificationService.warning(NotificationConst.TITLE_WARNING, "Só pode haver uma O.S Principal!");
      return;
    }

    if (this.ordemServico.id.toString() == this.txtNumeroOS) {
      this._notificationService.warning(NotificationConst.TITLE_WARNING, "Não é possível fazer vínculo com mesma O.S!");
      return;
    }

    try {
      let res = await this._ordemServicoService.localizarESalvarOSAberta(this.txtNumeroOS, this.ordemServico.id);

      if (AmfUtil.validarResponse(res)) {
        this.txtNumeroOS = "";
        let OSAdicionada = new OrdemServico();
        OSAdicionada = res.data.body;
        this._gdosVinculada.push(OSAdicionada);
        this.listar();
      } else {
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "O.S não encontrada!");
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  excluirVinculo(row: any) {
    this._alertService.questionYesNo(NotificationConst.TITLE_ATENCAO, "Deseja excluir o vínculo com a O.S " + row.id + "?", () => {
      this.excluirConfirmado(row.idVinculo);
    }, this)
  }

  private async excluirConfirmado(idVinculo: number) {
    try {
      let res = await this._ordemServicoService.excluirVinculo(idVinculo);
      if (AmfUtil.validarResponse(res)) {
        console.log(res.data.body);
        this._notificationService.success(NotificationConst.TITLE_SUCCESS, res.data.body);
        this.listar();
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }

    // objetoRemoto = new ObjetoRemoto( onResultExcluir, Service.ORDEM_SERVICO, true );
    // objetoRemoto.getOperation( "excluirVinculo" ).send( gdDados.selectedItem.idVinculo );
  }

  visualizarOS(evento: any) {
    if (evento.type == "dblclick") {
      console.log(evento.row.id);
      let call: Object = new Object({ codord: evento.row.id, apenasVisualizar: this.apenasVisualizar, atualizaCamposTela: true })
      this.callback(call);
      this.hide();

      // 	telaOrdemServico.apenasVisualizar = apenasVisualizar;
      // 	telaOrdemServico.atualizaCamposTela = true;
      // 	telaOrdemServico.alterarRegistro( Number( gdDados.selectedItem.id ));
    }

  }

}
