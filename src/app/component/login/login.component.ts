import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivationStart, Router, RouterOutlet } from '@angular/router';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Parametro } from 'src/app/model/web/parametro';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';
import { AuthService } from 'src/app/service/auth/auth.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AtualizacaoBancoService } from 'src/app/service/web/atualizacao-banco.service';
import { ParametroService } from 'src/app/service/web/parametro.service';
import { UsuarioAcaoService } from 'src/app/service/web/usuario-acao.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { UsuarioAcaoStorageService } from 'src/app/storage/web/usuario-acao-storage.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { environment } from 'src/environments/environment';
import {CookieService} from 'ngx-cookie-service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  formGroup: FormGroup;
  isLoading: boolean = false;
  _tokenCookie: TokenCookieService;
  login: boolean = true;
  @ViewChild(RouterOutlet) outlet!: RouterOutlet;

  readonly VERSION_BUILD = 5;

  constructor(private _atualizacaoBancoService: AtualizacaoBancoService,
              private _usuarioAcaoService: UsuarioAcaoService,
              private _usuarioAcaoStorage: UsuarioAcaoStorageService,
              private _usuarioService: UsuarioService,
              private _notificationService: NotificationService,
              private _usuarioStorage: UsuarioStorageService,
              private _parametroService: ParametroService,
              private _parametroStorage: ParametroStorageService,              
              private _router: Router,
              private _authService: AuthService,
              private _cookieService: CookieService) {

    this._tokenCookie = new TokenCookieService(this._cookieService);

    this.formGroup =  new FormGroup({});
    this.initForm();
  }

  ngOnInit() {}

  onGetVersion() {
    return environment.version + ' - beta';
  }

  initForm() {
    this.formGroup = new FormGroup({
      login: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
      email: new FormControl('')
    });
  }

  async logar(){
    await this._authService.login(this.formGroup.value);
  }

  onGetImgFestiva() {
    if (LoginComponent.isNatal()) {
      return `assets/images/natal.png`;
    }
    if (LoginComponent.isAnoNovo()) {
      return `assets/images/anonovo.png`;
    }
    return '';
  }

  dataFestiva() {
    return LoginComponent.isNatal() || LoginComponent.isAnoNovo();
  }

  private static isNatal() {
    return new Date().getMonth() == 11 && new Date().getDate() <= 25;
  }

  private static isAnoNovo() {
    return (new Date().getMonth() == 11 && new Date().getDate() > 25) || (new Date().getMonth() == 0 && new Date().getDate() < 7);
  }

  onGetLogo() {
    return `${environment.pathImg}sg-logo-azul.png`;
  }

  esqueceuSenha(){
    this.login = false
  }

  enviarEmail(){

  }


}
