import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { Usuario } from 'src/app/model/web/usuario';
import { AlertService } from 'src/app/service/shared/alert.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { UsuarioPermissao } from 'src/app/model/web/usuario-permissao';
import { PermissionUtil } from 'src/app/util/permission-util';
import { Router } from '@angular/router';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

@Component({
  selector: 'app-alterar-senha',
  templateUrl: './alterar-senha.component.html',
  styleUrls: ['./alterar-senha.component.scss']
})
export class AlterarSenhaComponent {

  @ViewChild('modalAlterarSenha') modalAlterarSenha!: ModalBasicComponent;

  usuario = new Usuario;
  senhaAtual: boolean = false;
  formGroup!: FormGroup;
  buscarUsuarios: boolean = false;
  editarIdUsuario: boolean = false;
  usuarioSelect = new Array();
  usuarioSelectOptions = new Array();
  usuarioPermissao = new UsuarioPermissao();
  private _hasPermissionAlterar: boolean = false;
  private filtros: Filtro[] = [];
  atualizarSenha: boolean = false;
  titulo = "Alterar Senha";

  @Input() abrirModal = "S";

  constructor(private _usuarioService: UsuarioService,
    private _notificationService: NotificationService,
    private _alertService: AlertService,
    private _usuarioStorageService: UsuarioStorageService,
    private _router: Router,
    private _parametroStorage: ParametroStorageService,
    private _tokenCookie: TokenCookieService) {
    this.initForm();

  }

  open() {
    this.usuario = this._usuarioStorageService.get();
    this.permissoes();
    this.loadUsuarios();
    this.carregarCampos(this.usuario);
    this.modalAlterarSenha.show();
  }

  permissoes() {
    this._hasPermissionAlterar = PermissionUtil.hasPermission(this._usuarioStorageService.get().permissoes, 'Usuario', 'alterarOutros');
    this.editarIdUsuario = true;
    this.buscarUsuarios = false;
    this.senhaAtual = true;
    if ( this._hasPermissionAlterar ) {
      this.editarIdUsuario = false;
      this.buscarUsuarios = true;
      this.senhaAtual = false;
    }
  }

  initForm() {
    this.formGroup = new FormGroup({
      id: new FormControl(''),
      nome: new FormControl(''),
      login: new FormControl(''),
      senhaAtual: new FormControl(''),
      novaSenha: new FormControl(''),
      confirmarSenha: new FormControl('')
    });
  }

  async hide() {
    if(this.atualizarSenha){
      this.logoff();
    }
    this.closed()
  }

  closed(){
    this.modalAlterarSenha.hide();
    this.formGroup.reset();
  }

  async loadUsuarios() {
    try {
      this.filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, 'N'));
      let res = await this._usuarioService.listar(this.filtros);
      if (AmfUtil.validarResponse(res)) {
        let usuarioResult = res.data.body;
        this.usuarioSelectOptions = usuarioResult.map(
          (usuario: any) => new Option(`${usuario.id} - ${usuario.nome}`, usuario.id)
        );
        this.usuarioSelect = usuarioResult;
      }
    } catch(e: any) {
      console.error('AlterarSenhaComponent.loadUsuarios', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  onChangeNome() {
    this.usuario = this.usuarioSelect.find(element => {
      return element.id == this.formGroup.controls['nome'].value;
    });
    this.carregarCampos(this.usuario);
  }

  carregarCampos(usuario: Usuario) {
    this.formGroup.controls['id'].setValue(usuario.id);
    this.formGroup.controls['login'].setValue(usuario.login);
    if ( this.buscarUsuarios ) {
      this.formGroup.controls['nome'].setValue(usuario.id);
    } else {
      this.formGroup.controls['nome'].setValue(usuario.nome);
    }
  }

  validaCampos() {
    if ( this.senhaAtual ) {
      if (!this.formGroup.controls["senhaAtual"].value) {
        this._alertService.message("Atenção", "Campo 'Senha atual' é obrigatório.");
        return;
      }
    }
    if (!this.formGroup.controls["novaSenha"].value) {
      this._alertService.message("Atenção", "Campo 'Nova senha' é obrigatório.");
      return;
    }
    if (!this.formGroup.controls["confirmarSenha"].value) {
      this._alertService.message("Atenção", "Campo 'Confirmar senha' é obrigatório.");
      return;
    }
    if (this.formGroup.controls["novaSenha"].value != this.formGroup.controls["confirmarSenha"].value) {
      this._alertService.message("Atenção", "Nova senha diferente da confirmação de senha.");
      return;
    }
    this.salvar();
  }

  async salvar() {
    try {
      let usuario: Usuario = Object.assign(new Usuario(), this.formGroup.value);
      usuario.permiteAlterar = 'S'
      let res = await this._usuarioService.alterarSenha(usuario);

      if(res.data.body == "UPDATE_OK"){
        this._notificationService.success(NotificationConst.TITLE_SUCCESS, `Salvo com sucesso.`);
        if(this.atualizarSenha){
          this.logoff();
        }else{
          this.hide();
        }

      } else {
        this._alertService.message(NotificationConst.TITLE_DEFAULT, res.data.body);
      }

    } catch (e: any) {
      console.error('AlterarSenhaComponent.salvar', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  logoff(){
    this._tokenCookie.delete();
    this._usuarioStorageService.delete();
    this._parametroStorage.delete();
    this._router.navigate(['']);
  }
}
