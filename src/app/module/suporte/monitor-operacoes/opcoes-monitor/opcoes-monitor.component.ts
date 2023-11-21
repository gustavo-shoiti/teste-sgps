import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { NotificationConst } from 'src/app/const/notification-const';
import { Usuario } from 'src/app/model/web/usuario';
import { TelaSenhaSuporteComponent } from 'src/app/module/ordem-servico/ordem-servico/tela-senha-suporte/tela-senha-suporte.component';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { PermissionUtil } from 'src/app/util/permission-util';
import { AgendamentoTecnicoComponent } from '../../agendamento/agendamento-tecnico/agendamento-tecnico.component';
import { ModalAtendimentoOrdemServicoComponent } from '../modal-atendimento-ordem-servico/modal-atendimento-ordem-servico.component';

@Component({
  selector: 'app-opcoes-monitor',
  templateUrl: './opcoes-monitor.component.html',
  styleUrls: ['./opcoes-monitor.component.scss']
})
export class OpcoesMonitorComponent {
  @ViewChild('modalAtendimentoOS') modalAtendimentoOS !: ModalAtendimentoOrdemServicoComponent;
  @ViewChild('agendamentoTecnico') agendamentoTecnico !: AgendamentoTecnicoComponent;
  @ViewChild('senhaSuporte') senhaSuporte!: TelaSenhaSuporteComponent;

  visible = false;
  agendamento = false;
  ordemServicoAlterar: boolean = false;
  ordemServicoAlterarOutros: boolean = false;
  podeAgendarParaSiProprio: boolean = false;
  podeAgendarParaOutros: boolean = false;
  zerarEstacaoAlterar: boolean = false;

  ticketHistorico: any;
  usuario = new Usuario;

  top = 0;
  left = 0;

  constructor(private elementRef: ElementRef,
    private _usuarioStorage: UsuarioStorageService,
    private _homeComponent: HomeComponent,
    private _usuarioService: UsuarioService,
    private _notificacaoService: NotificationService) {
    this.usuario = this._usuarioStorage.get();
  }

  show() {
    this.visible = true;
  }

  alterarAtendimento() {
    if (this.ticketHistorico.fkIdVendedor == this.usuario.fkIdVendedor) {
      if (this.ordemServicoAlterar) {
        this.editarAtendimento(this.ticketHistorico.fkIdCodord)
      }
    } else if (this.ordemServicoAlterarOutros) {
      this.editarAtendimento(this.ticketHistorico.fkIdCodord)
    }
    this.visible = false;
  }

  private async editarAtendimento(codord: number) {
    this.modalAtendimentoOS.alterarTipoAtendimento(codord);
    this.modalAtendimentoOS.open(() => this.callback());
  }

  callback() {

  }

  editarOS() {
    if (this.ticketHistorico.fkIdVendedor == this.usuario.fkIdVendedor) {
      if (this.ordemServicoAlterar) {
        this.editarOrdemServico(this.ticketHistorico.fkIdCodord);
      }
    } else if (this.ordemServicoAlterarOutros) {
      this.editarOrdemServico(this.ticketHistorico.fkIdCodord);
    }
    this.visible = false;
  }

  async editarOrdemServico(codigoOS: number) {
    this._homeComponent.openOrdemServico(codigoOS, true, false)

  }
  //---------------
  async exibirOrdensDeServicoAbertas() {
    console.log(this.ticketHistorico.idTecnico);
    this._homeComponent.abrirTelaListagemOrdemServico(this.ticketHistorico.idTecnico, "ordemServicoAberta");
    this.visible = false;
  }

  async exibirOrdensDeServicoDeHoje() {
    console.log(this.ticketHistorico.idTecnico);
    this._homeComponent.abrirTelaListagemOrdemServico(this.ticketHistorico.idTecnico, "ordemServicoHoje");
    this.visible = false;
  }

  async exibirAtendimentosDeHoje() {
    console.log(this.ticketHistorico.idTecnico);
    this._homeComponent.abrirTelaListagemOrdemServico(this.ticketHistorico.idTecnico, "atendimentosDeHoje");
    this.visible = false;
  }

  novoAgendamentioTecnico() {
    this.podeAgendarParaSiProprio = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'AgendamentoDeTecnico', 'inserir');
    this.podeAgendarParaOutros = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'AgendamentoDeTecnico', 'alterarOutros');

    if (this.podeAgendarParaSiProprio || this.podeAgendarParaOutros) {
      this.agendamentoTecnico.open();
    }
    this.visible = false;
  }

  async zerarEstacao() {
    this.zerarEstacaoAlterar = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'ZerarEstacao', 'alterar');
    if (this.zerarEstacaoAlterar) {
      let idTec = this.ticketHistorico.idTecnico.toString();

      try {
        let res = await this._usuarioService.limpaEstacao(idTec)
        if (AmfUtil.validarResponse(res)) {
          this._notificacaoService.success(NotificationConst.TITLE_SUCCESS, res.data.body);
        }
      } catch (error: any) {
        console.error(error);
        this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
    this.visible = false;
  }

  gerarSenhaSuporte() {
    this.senhaSuporte.open();
    this.senhaSuporte.formulario.controls['txtCodigoClienteSgsCli'].setValue(this.ticketHistorico.codSgsCli.toString());
    this.senhaSuporte.buscaCliente();
    this.visible = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.visible = false;
    }
  }

}
