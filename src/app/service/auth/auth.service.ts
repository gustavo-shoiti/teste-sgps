import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { MenuComponent } from 'src/app/component/menu/menu.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Parametro } from 'src/app/model/web/parametro';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { UsuarioAcaoStorageService } from 'src/app/storage/web/usuario-acao-storage.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationService } from '../shared/notification.service';
import { ParametroService } from '../web/parametro.service';
import { UsuarioAcaoService } from '../web/usuario-acao.service';
import { UsuarioService } from '../web/usuario.service';
import {CookieService} from 'ngx-cookie-service';
import { UsuarioEquipe } from 'src/app/model/web/usuario-equipe';
import { AlertConst } from 'src/app/const/alert-const';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private _tokenCookie: TokenCookieService;

  constructor(private _usuarioService: UsuarioService,
              private _notificationService: NotificationService,
              private _usuarioStorageService: UsuarioStorageService,
              private _router: Router,
              private _usuarioAcaoService: UsuarioAcaoService,
              private _usuarioAcaoStorageService: UsuarioAcaoStorageService,
              private _parametroService: ParametroService,
              private _parametroStorageService: ParametroStorageService,
              private _cookieService: CookieService) {
    this._tokenCookie = new TokenCookieService(_cookieService)
  }

  async login(credenciais: any){
    try {
      let res = await this._usuarioService.login(credenciais.login, credenciais.password);

      if (!res.data.body.ERRO) {
        let usuario = Object.assign(new Usuario(), res.data.body);
        if (this.validUsuario(usuario)) {
          await this.entrar(usuario);
        }
      } else {
        this._notificationService.warning(NotificationConst.TITLE_WARNING, `${res.data.body.ERRO} A senha foi alterado em ${res.data.body.dataUtlAlteracaoSenha}`);
      }

    } catch (e: any) {
      console.error('LoginComponent.logar', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  private validUsuario(usuario: Usuario) {
    if (usuario.isBloqueado()) {
      this._notificationService.warning(NotificationConst.TITLE_WARNING, 'Usuário inativo.');
      return false;
    }

    /*
    * Verifica se o usuário possui equipes vinculadas
    * Regra adicionada apenas na versão Angular do frontend para evitar problemas de usabilidade
    */
    if(!usuario.equipes) {
      this._notificationService.warning(NotificationConst.TITLE_WARNING, 'Usuário não possui equipe alguma vinculada.');
      return false;
    }

    return true;
  }

  private async entrar(usuario: Usuario) {
    await this.loadAcoes()
    await this.loadParam(usuario);

    if (usuario.equipes){
      if(usuario.equipes.length > 1){
        let fkIdEquipePadrao = usuario.fkIdEquipePadrao;
        if(usuario.fkIdEquipePadrao != null){
          usuario.equipes.forEach(usuarioEquipe => {
            if(usuarioEquipe.equipe.id == fkIdEquipePadrao){
              usuario.equipeSelecionada = usuarioEquipe;
            }
          });
        }else {
          usuario.equipeSelecionada = usuario.equipes[0];
          this._notificationService.warning(AlertConst.TITLE_WARNING, "Selecione uma equipe padrão no cadastro do usuario.");
        }
      }else{
        usuario.equipeSelecionada = usuario.equipes[0];
      }
    }

    this._usuarioStorageService.set(usuario);
    this._tokenCookie.set(usuario.token);
    await this._router.navigate(['/home']);
  }

  private async loadAcoes() {
    try {
      let res = await this._usuarioAcaoService.listar(new Array);
      if (AmfUtil.validarResponse(res)) {
        this._usuarioAcaoStorageService.set(Object.assign(new UsuarioAcao(), res.data.body));
      }
    } catch (e: any) {
      console.error('LoginComponent.loadAcoes',e)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message)
    }
  }

  private async loadParam(usuario: Usuario) {
    try {
      let filtros = new Array<Filtro>();
      filtros.push(new Filtro(FiltroConst.PARAMETRO_DEPARTAMENTO_FK_ID_DEPARTAMENTO, usuario.departamento.id.toString()));
      let res = await this._parametroService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._parametroStorageService.set(Object.assign(new Array<Parametro>(), res.data.body));
      }
    } catch (e: any) {
      console.error('LoginComponent.loadParam',e)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message)
    }
  }

  async recuperarSenha(credencials: any) {
    try {
      await this._usuarioService.recuperarSenha(credencials.email)
    } catch (e: any) {
      console.error('LoginComponent.loadParam',e)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message)
    }
  }

  logOff(){
    this._tokenCookie.delete();
    this._usuarioStorageService.delete();
    this._parametroStorageService.delete();
    this._router.navigate(['']);
  }

}
