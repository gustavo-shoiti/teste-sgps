import { Component, OnInit, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { UsuarioAcaoConst } from 'src/app/const/usuario-acao-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { PriorizacaoService } from 'src/app/service/web/priorizacao.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioAcaoStorageService } from 'src/app/storage/web/usuario-acao-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { OrdemServicoComponent } from '../ordem-servico.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-tela-sla',
  templateUrl: './tela-sla.component.html',
  styleUrls: ['./tela-sla.component.scss']
})
export class TelaSLAComponent implements OnInit  {

  @ViewChild('modal') modal!: ModalBasicComponent ;

  ordemServico: OrdemServico = new OrdemServico();
  callback!: Function;
  usuarioAcao: UsuarioAcao[] = [];
  telaAnterior!: OrdemServicoComponent;

  fecharTelaOrdemServico: Boolean = false;

  txtPrioridadeAlta: string = "";
  txtPrioridadeNormal: string = "";
  txtPrioridadeBaixa: string = "";
  sla: string = "";
  escolhido: string = "";

  codord: number = 0;
  tecnicoSLA: number = 0;
  fkIdCategoria: number = 0;

  _arraySLA = new Array();
  _arrayPrioridade = new Array();
  _arraySLASelecionados = new Array();

  constructor(private _notificacaoService: NotificationService,
              private _priorizacaoService: PriorizacaoService,
              private _usuarioAcaoStorageService: UsuarioAcaoStorageService,
              private _cardManagerService: CardmanagerService) { }

  ngOnInit() {
    this.listar();
  }

  private async listar(){
    let filtros = new Array();

    if(this.fkIdCategoria){
      filtros.push(new Filtro(FiltroConst.PRIORIZACAO_CATEGORIA, this.fkIdCategoria ? this.fkIdCategoria.toString() : ""));

      try {
        let res = await this._priorizacaoService.listar(filtros);

        if(AmfUtil.validarResponse(res)){
          this._arraySLA = res.data.body;

          this._arraySLA.forEach(sla => {
            if(sla.tipo == 'ALTA') {
              this._arrayPrioridade.push(sla);
              this.txtPrioridadeAlta = sla.descricao;
            } else if(sla.tipo== 'NORMAL'){
              this._arrayPrioridade.push(sla);
              this.txtPrioridadeNormal = sla.descricao;
            } else if(sla.tipo == 'BAIXA' ){
            this._arrayPrioridade.push(sla);
              this.txtPrioridadeBaixa = sla.descricao;
            }
          });
        }
      } catch (error: any) {
        console.error(error);
        await this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  open(callback: any){
    this.usuarioAcao = Object.assign(new Array<UsuarioAcao>() , this._usuarioAcaoStorageService.get());
    this.callback = callback;
    this.listar();
    this.modal.show();
    this._cardManagerService.addCard('modalTelaSLA');
  }

  onClose() {
    this.modal.hide();
    this._cardManagerService.removeCard('modalTelaSLA');
  }

  alteraSla(event: any) {
    this.escolhido = event
    this.sla = event;
  }

  async pesquisarRegistro(){
    //verifica se sla é obrigatório
    let validar: boolean = false;
    this.usuarioAcao.forEach(usuarioAcao => {
      if( usuarioAcao.acao == UsuarioAcaoConst.SLA_OBRIGATORIO && usuarioAcao.fkIdUsuario == this.tecnicoSLA  ) {
        if(this.sla == ""){
          this._notificacaoService.warning(NotificationConst.TITLE_ATENCAO, "Preencha um valor de SLA");
          validar = true;
        }
      }
    });

    if(!validar){
      if(this.sla != ""){
        this.callback(this.sla);
        let slaArray = this._arrayPrioridade.find(prioridade => prioridade.tipo == this.sla);
        this.telaAnterior.carregaSLA(slaArray)
      }
     this.onClose();
    }
  }

}
