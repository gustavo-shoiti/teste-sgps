import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { NotificationConst } from 'src/app/const/notification-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

import { AuthService } from 'src/app/service/auth/auth.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AtualizacaoBancoService } from 'src/app/service/web/atualizacao-banco.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { environment } from 'src/environments/environment';
import {CookieService} from 'ngx-cookie-service';
import { AlertService } from "../../service/shared/alert.service";
import { AlertConst } from "../../const/alert-const";
import { inject } from "@angular/core";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})


export class LoginComponent implements OnInit {
  private _alertService: AlertService = inject(AlertService)
  formGroup: FormGroup;
  isLoading: boolean = false;
  _tokenCookie: TokenCookieService;
  login: boolean = true;
  @ViewChild(RouterOutlet) outlet!: RouterOutlet;

  @ViewChild("txtLogin", { static: false }) txtLogin!: ElementRef;
  @ViewChild("txtSenha", { static: false }) txtSenha!: ElementRef;

  loginInvalid: boolean = false;

  readonly VERSION_BUILD = 5;
  version = environment.version;

  constructor(private _atualizacaoBancoService: AtualizacaoBancoService,
              private _notificationService: NotificationService,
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


  enterNextLogin(id: string) {
    switch (id) {
      case "txtLogin":
        if (this.txtLogin.nativeElement.value === '') {
          this.loginInvalid = true;
        } else {
          this.loginInvalid = false;
          this.txtSenha.nativeElement.focus();
        }
        break;
    }
  }

  async onSubmit() {
    if (this.formGroup.valid) {
      try {
        this.isLoading = true;
        let res = await this._atualizacaoBancoService.obterEstadoAtualizacaoSistemaBanco(this.onGetVersion());

        if (AmfUtil.validarResponse(res)) {
          if (this.validVersao(res.data.body)) {
            await this.logar();
          }
        }

      } catch (e: any) {
        console.error(e);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      } finally {
        this.isLoading = false;
      }
    }
  }

  private validVersao(retornoVersao: number): boolean {
    let VERSAO_FRONT_MAIS_ATUALIZADO = 1;
    let VERSAO_FRONT_DESATUALIZADO = 2;
    let VERSAO_FRONT_IGUAL = 3;

    switch (retornoVersao) {
      case VERSAO_FRONT_DESATUALIZADO:
        this._notificationService.warning(NotificationConst.TITLE_WARNING, 'A versão do front está desatualizado.');
        return false;
      case VERSAO_FRONT_IGUAL:
        return true;
      case VERSAO_FRONT_MAIS_ATUALIZADO:
        this._notificationService.warning(NotificationConst.TITLE_WARNING, 'A versão do banco está desatualizado.');
        return false;
      default:
        return false;
    }
  }

  onGetImgFestiva() {
    if (LoginComponent.isNatal()) {
      return 'assets/images/natal.png';
    }
    if (LoginComponent.isAnoNovo()) {
      return 'assets/images/anonovo.png';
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
      if (!this.formGroup.value.email) {
        this._alertService.message(AlertConst.TITLE_WARNING, "Campo email vazio")
        return;
      }

      this._authService.recuperarSenha(this.formGroup.value)
      .then(() => {
          this._alertService.message(AlertConst.TITLE_SUCCESS, "Email enviado!")
      })

      this.login = true;
    }
}
