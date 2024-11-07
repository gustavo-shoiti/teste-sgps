import { HttpClient } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { ModalListagemClientePesquisaComponent } from 'src/app/component/modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { RedirectRelatorio } from 'src/app/service/util/redirect-relatorio';
import { LogService } from 'src/app/service/web/log.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';

@Component({
  selector: 'app-tela-senha-suporte',
  templateUrl: './tela-senha-suporte.component.html',
  styleUrls: ['./tela-senha-suporte.component.scss']
})
export class TelaSenhaSuporteComponent {

  @ViewChild('modalSenhaSuporte') modalSenhaSuporte!: ModalBasicComponent;
  @ViewChild('modalListagemClientePesquisa') modalListagemClientePesquisa!: ModalListagemClientePesquisaComponent;

  formulario!: FormGroup;

  _usuario: Usuario;

  txtSenha: String = "";

  editorConfig: AngularEditorConfig = {
    showToolbar: false,
    height: '150px',
    maxHeight: '150px',
    width: '100%',
    editable: false

  };

  constructor(private _notificacaoService: NotificationService,
    private _usuarioStorageService: UsuarioStorageService,
    private http: HttpClient,
    private _logService: LogService,
    private _cardManagerService: CardmanagerService) {
    this.carregarFomulario();
    this._usuario = this._usuarioStorageService.get();
  }

  open() {
    this.modalSenhaSuporte.show();
    this._cardManagerService.addCard("modalSenhaSuporte")
  }

  private carregarFomulario() {
    this.formulario = new FormGroup({
      txtCodigoClienteSgsCli: new FormControl('', Validators.required),
      txtCPF: new FormControl('', Validators.required),
      txtNome: new FormControl('', Validators.required),
      txtMotivo: new FormControl('', Validators.required)
    });
  }

  private limparCampos() {
    this.formulario.controls['txtCodigoClienteSgsCli'].setValue("");
    this.formulario.controls['txtCPF'].setValue("");
    this.formulario.controls['txtNome'].setValue("");
    this.formulario.controls['txtMotivo'].setValue("");
  }

  codigoClienteSgsCli_KeyDown() {
    this.buscaCliente();
  }

  buscaCliente() {
    if (this.formulario.controls['txtCodigoClienteSgsCli'].value != "") {
      this.modalListagemClientePesquisa.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CODIGO_SGS;
      this.modalListagemClientePesquisa.textoFiltro = this.formulario.controls['txtCodigoClienteSgsCli'].value;
      this.modalListagemClientePesquisa.loadClienteService();
      this.modalListagemClientePesquisa.open();
    } else {
      this.formulario.controls['txtCodigoClienteSgsCli'].setValue("");
      this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Cliente Inexistente!")
    }
  }

  fantasiaCliente_KeyDown() {
    this.modalListagemClientePesquisa.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_NOME_FANTASIA;
    this.modalListagemClientePesquisa.textoFiltro = this.formulario.controls['txtNome'].value;
    this.modalListagemClientePesquisa.loadClienteService();
    this.modalListagemClientePesquisa.open();
  }

  cpfCliente_KeyDown() {
    this.modalListagemClientePesquisa.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CNPJ_CPF;
    this.modalListagemClientePesquisa.textoFiltro = this.formulario.controls['txtCPF'].value;
    this.modalListagemClientePesquisa.loadClienteService();
    this.modalListagemClientePesquisa.open();
  }

  async gerarSenha() {
    let empresa: String = RedirectRelatorio.getProduto().toLowerCase() == "sgpsweb-angular" ? "sg" : "rjk";

    let url: String = "http://sgps.sgsistemas.com.br:8080/webserviceSG-api/senha/instalacao/"
      + empresa + "?TIPO=SUPORTE"
      + "&CNPJ=" + this.formulario.controls['txtCPF'].value
      + "&EMPRESA=" + this.formulario.controls['txtCodigoClienteSgsCli'].value
      + "&USUARIO=" + this._usuario.login
      + "&MOTIVO=" + this.formulario.controls['txtMotivo'].value;

    this.http.get(`${url}`).subscribe((resultado: any) => this.txtSenha = resultado["resposta"]);

    try {
      await this._logService.gravarLog(empresa, this.formulario.controls['txtCPF'].value, this.formulario.controls['txtCodigoClienteSgsCli'].value, this.formulario.controls['txtNome'].value, this.formulario.controls['txtMotivo'].value)
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  openListagemCliente(buscar?: any) {
    this.formularioBuilder(buscar);
  }

  async formularioBuilder(buscar?: any) {
    if (buscar) {
      this.formulario.controls['txtCodigoClienteSgsCli'].setValue(buscar.sgscli.empresa);
      this.formulario.controls['txtCPF'].setValue(buscar.cadcli.cgccpf10);
      this.formulario.controls['txtNome'].setValue(buscar.cadcli.nomefan10);
    }

  }

  onCloseModal() {
    this.openListagemCliente(this.modalListagemClientePesquisa.afterBuscar);
  }

  onclose(){
    this.modalSenhaSuporte.hide()
    this.formulario.reset()
    this._cardManagerService.removeCard("modalSenhaSuporte")
  }

}
