import { Component, OnInit, ViewChild } from '@angular/core';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { NotificationConst } from 'src/app/const/notification-const';
import { DetalheAtendimentoOS } from 'src/app/model/web/detalhe-atendimento-os';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { DetalheAtendimentoOSService } from 'src/app/service/web/detalhe-atendimento-os-service.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';

@Component({
  selector: 'app-tela-cadastro-detalhe-atendimento',
  templateUrl: './tela-cadastro-detalhe-atendimento.component.html',
  styleUrls: ['./tela-cadastro-detalhe-atendimento.component.scss']
})
export class TelaCadastroDetalheAtendimentoComponent implements OnInit {
  @ViewChild('modalDetalheAtendimento') modalDetalheAtendimento!: ModalBasicComponent;

  detalheAtendimentoOS: DetalheAtendimentoOS = new DetalheAtendimentoOS();

  statusSalvar: string = "";
  txtDetalhesDoAtendimento: string = "";
  lblSanvandoAutomatico: string = "";
  idCodOrd: number = 0;

  idTimeout: number = 0;

  _usuario: Usuario = new Usuario;

  isFechandoTela: boolean = false;
  apenasVisualizar: boolean = false;

  callback!: Function;

  editorConfig: AngularEditorConfig = {
    showToolbar: false,
    height: '150px',
    maxHeight: '150px',
    width: '100%',
    editable: true
  };

  constructor(private _notificacaoService: NotificationService,
    private _detalheAtendimentoService: DetalheAtendimentoOSService,
    private _usuarioStorage: UsuarioStorageService,
    private _cardManagerService: CardmanagerService) { }

  ngOnInit() {
    this._usuario = Object.assign(new Usuario(), this._usuarioStorage.get());
  }

  open() {
    this.modalDetalheAtendimento.show();
    this._usuario = Object.assign(new Usuario(), this._usuarioStorage.get());
  }

  async localizarDetalhesAtendimento(ticket: number, callback: any) {
    this.open();
    this._cardManagerService.addCard("Detalhe atendimento");
    this.callback = callback;
    try {
      this.idCodOrd = ticket;
      let res = await this._detalheAtendimentoService.localizar(ticket.toString());

      if (AmfUtil.validarResponse(res)) {
        this.detalheAtendimentoOS = Object.assign(new DetalheAtendimentoOS(), res.data.body);
        this.txtDetalhesDoAtendimento = this.detalheAtendimentoOS.descricao;
      } else {
        this.txtDetalhesDoAtendimento = "";
      }

      // txtDetalhesDoAtendimento.setFocus();


    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

  onClose(){
    this.modalDetalheAtendimento.hide()
    this._cardManagerService.removeCard("Detalhe atendimento")
  }

  salvarAutomaticoComTimeout() {
    this.statusSalvar = DetalheAtendimentoOS.STATUS_DIGITANDO;
  }

  hide() {
    this.modalDetalheAtendimento.hide();
  }

  async salvar(automatico: Boolean, imprimirEmSeguida: Boolean = false, eventoF3: Boolean = false, logDeOndeEstaSalvando: String = "Não definido") {
    this.detalheAtendimentoOS.login = this._usuario.login;
    this.detalheAtendimentoOS.fkIdOrdemServico = this.idCodOrd;

    if (automatico) {
      clearTimeout(this.idTimeout);

      this.detalheAtendimentoOS.descricao = this.txtDetalhesDoAtendimento;

      try {
        let res = await this._detalheAtendimentoService.salvar(this.detalheAtendimentoOS);
        if (AmfUtil.validarResponse(this.detalheAtendimentoOS)) {
          let detalhes = res.data.body;
          this.detalheAtendimentoOS.id = detalhes.id;
          this.detalheAtendimentoOS.dataHorarioAlteracao = '<br>' + detalhes.dataHorarioAlteracao ;

          // this.lblSanvandoAutomatico.setStyle("color", "#34A00B");
          this.lblSanvandoAutomatico = "Salvo, " + detalhes.dataHorarioAlteracao;

          this.statusSalvar = DetalheAtendimentoOS.STATUS_SALVO;
        }else{
          setTimeout(() => (this.lblSanvandoAutomatico = ""), 3000);
        }
        this.hide();

      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
      }

    } else {

      if (this.txtDetalhesDoAtendimento == "") {
        this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Por favor, preencha os Detalhes do atendimento.");
        return;
      }
      this.detalheAtendimentoOS.descricao = "<br>" + this.txtDetalhesDoAtendimento + "<br><br>";

      this.lblSanvandoAutomatico = "";

      try {
        let res = await this._detalheAtendimentoService.congelar(this.detalheAtendimentoOS);
        if (AmfUtil.validarResponse(res)) {
          this.callback(res.data.body);
          this.txtDetalhesDoAtendimento = "";
          this.detalheAtendimentoOS = new DetalheAtendimentoOS();
          this.hide();
        }

      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
      }
    }
  }

  private salvarAutomatico() {
    if(this.isFechandoTela){
      this.isFechandoTela = false;
      this.lblSanvandoAutomatico = "";
      return;
    }
    //Grava automático somente se não for finalizar a O.S.
    if( this.verificaDadosIguais()) {

      // lblSanvandoAutomatico.setStyle("color", "#335BFF");
      this.lblSanvandoAutomatico = "Salvando alterações...";
      this.statusSalvar = DetalheAtendimentoOS.STATUS_SALVANDO;
      this.salvar( true, false, false, "Salvando AUTOMATICO" );
    }
  }

  private verificaDadosIguais(): Boolean {
    var alterou: Boolean = false;

    //Altera a quebra de linha pois vem do PHP como \n mas o as3 utiliza \r no campo
    if( this.txtDetalhesDoAtendimento != this.detalheAtendimentoOS.descricao ) {
      alterou = true;
    }
    return alterou;
  }

}
