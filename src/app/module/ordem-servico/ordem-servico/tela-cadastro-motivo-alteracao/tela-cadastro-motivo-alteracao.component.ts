import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { MotivoResultadoAlteracaoOS } from 'src/app/model/web/motivo-resultado-alteracao-os';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { MotivoResultadoAlteracaoOSService } from 'src/app/service/web/motivo-resultado-alteracao-os.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';
import { OrdemServicoComponent } from '../ordem-servico.component';

@Component({
  selector: 'app-tela-cadastro-motivo-alteracao',
  templateUrl: './tela-cadastro-motivo-alteracao.component.html',
  styleUrls: ['./tela-cadastro-motivo-alteracao.component.scss']
})
export class TelaCadastroMotivoAlteracaoComponent implements OnInit {
  @ViewChild("modal") modal!: ModalBasicComponent;

  txtMotivoAlteracao: String = "";
  txtResultadoEsperado: String = "";

  motivoResultadoAlteracaoOS: MotivoResultadoAlteracaoOS = new MotivoResultadoAlteracaoOS();
  telaAnterior!: OrdemServicoComponent;

  fecharTelaOrdemServico: boolean = false;
  imprimirOSEmSeguida: boolean = false;
  apenasVisualizar: boolean =  false;

  constructor(private _notificacaoService: NotificationService,
              private _motivoResultadoAlteracaoOSService: MotivoResultadoAlteracaoOSService) { }

  ngOnInit() {
  }

  open(){
    if(this.motivoResultadoAlteracaoOS != null){
      this.txtMotivoAlteracao = (this.motivoResultadoAlteracaoOS.motivo != null ? this.motivoResultadoAlteracaoOS.motivo : "");
      this.txtResultadoEsperado = (this.motivoResultadoAlteracaoOS.resultado != null ? this.motivoResultadoAlteracaoOS.resultado : "");
    }
    this.modal.show();
  }

  async salvar(){
    if(this.fecharTelaOrdemServico){
      if(this.txtMotivoAlteracao.length <= 0){
        this._notificacaoService.warning(NotificationConst.TITLE_WARNING,"O campo 'Motivo da alteração' deve ter no mínimo 6 caracteres");
      } else if(this.txtResultadoEsperado.length <= 0){
        this._notificacaoService.warning(NotificationConst.TITLE_WARNING,"O campo 'Resultado esperado' deve ter no mínimo 6 caracteres");
      }
    }

    this.motivoResultadoAlteracaoOS.motivo = this.txtMotivoAlteracao.toString();
    this.motivoResultadoAlteracaoOS.resultado = this.txtResultadoEsperado.toString();

    try {
      let res = await this._motivoResultadoAlteracaoOSService.salvar(this.motivoResultadoAlteracaoOS);
      if(AmfUtil.validarResponse(res)){
        this.modal.hide();
        if(this.fecharTelaOrdemServico){
          this.telaAnterior.salvar(true, this.imprimirOSEmSeguida)
        }else{
          this.telaAnterior.salvar(false, false, true, "Ultilizando o 'F3'")
          this.telaAnterior.telaCadastroMotivoAlteracao = null;
          this.telaAnterior.localizarMotivoResultadoAlteracaoOS(this.motivoResultadoAlteracaoOS.fkIdOrdemServico);
          this._notificacaoService.success(NotificationConst.TITLE_SUCCESS, "Alterações Salvas com Sucesso!")
        }
      }

    } catch (error: any) {
      console.error(error.message);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

}
