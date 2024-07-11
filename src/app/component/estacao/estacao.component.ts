import { Component, OnInit } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { ParametroConst } from 'src/app/const/parametro-const';
import { Estacao } from 'src/app/model/web/estacao';
import { Parametro } from 'src/app/model/web/parametro';
import { Usuario } from 'src/app/model/web/usuario';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EstacaoService } from 'src/app/service/web/estacao.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';

@Component({
  selector: 'app-estacao',
  templateUrl: './estacao.component.html',
  styleUrls: ['./estacao.component.scss']
})
export class EstacaoComponent implements OnInit {

  atualizarMonitor = "./assets/icon/monitor-operacoes/telefone-icone.png"

  identificacao: boolean = false;
  identificado: boolean = false;
  estacaoIdentifica: boolean = false;

  estacaoAtual = new Estacao();
  usuario: Usuario;
  parametro: Parametro[];

  txtEstacao: String = "";

  constructor(private _usuarioStorage: UsuarioStorageService,
              private _parametroStorageService: ParametroStorageService,
              private _estacaoService: EstacaoService,
              private _notificacaoService: NotificationService,
              private _alertService: AlertService,
              private _usuarioService: UsuarioService) {
    this.usuario = this._usuarioStorage.get();
    this.parametro = this._parametroStorageService.get();

  }

  ngOnInit() {
  }

  onClickIdentificar(){
    if(!this.identificacao)
      this.identificacao = true;
    else if(this.estacaoIdentifica)
      this.identificado = true;
    else
      this.identificacao = false;
  }

  onClickEstacao(){
    this.estacaoIdentifica = true;
    this.identificado = false;
    this.identificacao = true;
  }

  async salvarEstacao(){
    let parametro = this.parametro.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_ESTACAO_USUARIO_MONITOR_TV) || new Parametro;
    let estacaoUsuarioMonitorTV: any = parametro.valorParametro;

    if(this.txtEstacao == ""){
      this.txtEstacao = "0";
    }
    this.estacaoAtual = new Estacao();
    if(this.usuario.login == "tv"){
      this.estacaoAtual.estacao = Number( estacaoUsuarioMonitorTV.valorParametro );
    }else{
      this.estacaoAtual.estacao = Number( this.txtEstacao );
    }

    try {
      this.localizarUsuarioEstacao();
      let res = await this._estacaoService.localizar(this.estacaoAtual.estacao);
      if(res.data.body != null){
        this.estacaoAtual = Object.assign(new Estacao(), res.data.body)
      }else{
        if (this.estacaoAtual.estacao != 0) {
          this._alertService.message(NotificationConst.TITLE_ATENCAO, "Estação inválida");
        }
        return;
      }
      this.localizarUsuarioEstacao();
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async localizarUsuarioEstacao(){
    try {
      let res = await this._usuarioService.localizar(this.usuario.id);
      if(AmfUtil.validarResponse(res)){
        this.usuario = Object.assign(new Usuario(), res.data.body);

        this.usuario.fkIdEstacao = this.estacaoAtual.id;
        this.usuario.estacao = this.estacaoAtual;
        this.usuario.estacao.id = this.usuario.estacao.id == null ? 0 : this.usuario.estacao.id;
        this.usuario.estacao.ramal = this.usuario.estacao.ramal == null ? 0 : this.usuario.estacao.ramal;
        this.usuario.estacao.semRamal = this.usuario.estacao.semRamal == null ? 'N' : this.usuario.estacao.semRamal;
        this.usuario.fkIdEspecialidadeTecnico = this.usuario.fkIdEspecialidadeTecnico  == null ? 0 : this.usuario.fkIdEspecialidadeTecnico;
        this.usuario.fkIdEquipePadrao = this.usuario.fkIdEquipePadrao ? this.usuario.fkIdEquipePadrao : 0;
        await this.salvarUsuario();
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async salvarUsuario(){
    try {     
      await this._usuarioService.salvar(this.usuario,false);
      
      this.estacaoAtual = this.usuario.estacao;
      if( !this.estacaoAtual.id || this.estacaoAtual.id == 0) {
        this.identificacao = false;
        this.identificado = false;
        this.estacaoIdentifica = false;
      } else {
        if (this.estacaoAtual.semRamal == "S") {
          this.identificacao = true;
          this.identificado = false;
          this.txtEstacao = new String(this.estacaoAtual.ramal);
        } else {
          this.identificado = true;
          this.identificacao = false;
        }
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

}
