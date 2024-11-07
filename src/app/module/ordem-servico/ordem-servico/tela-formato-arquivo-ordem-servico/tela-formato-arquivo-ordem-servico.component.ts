import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { RedirectRelatorio } from 'src/app/service/util/redirect-relatorio';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';

@Component({
  selector: 'app-tela-formato-arquivo-ordem-servico',
  templateUrl: './tela-formato-arquivo-ordem-servico.component.html',
  styleUrls: ['./tela-formato-arquivo-ordem-servico.component.scss']
})
export class TelaFormatoArquivoOrdemServicoComponent implements OnInit {
  @ViewChild('modal') modal!: ModalBasicComponent;

  usuario: Usuario;
  callback!: Function;

  impressoraSelect: string = '';
  listaOSImpressao = new Array();
  impressoras = new Array();
  listaTecnicoImpressao = new Array();

  impressaoMultipla: boolean = false;
  imprimeDetalhamento: boolean = false;
  telaOrdemServico: boolean = false;
  telaListagemOrdemServico: boolean = false;
  rbPdf: boolean = false;
  rbPrn: boolean = false;
  ckImpimir: boolean = false;

  imprimeUmaOs: boolean = true;

  constructor(private _usuarioStorageService: UsuarioStorageService,
    private _notificacaoService: NotificationService,
    private _ordemServicoService: OrdemServicoService,
    private _cardManagerService: CardmanagerService) {
    this.usuario = this._usuarioStorageService.get();
  }

  ngOnInit() {
  }

  async open(callback?: any) {
    this.callback = callback;
    this.impressoras = this.usuario.impressoras;
    this.impressoraSelect = this.usuario.impressoras.length > 0 ? this.usuario.impressoras[0].nome : "";
    this._cardManagerService.addCard("modalFormatoArquivoOrdemServico")

    if (this.listaTecnicoImpressao.length == 0) {
      this.rbPdf = this.listaOSImpressao.length != 1;
    } else {
      this.listaOSImpressao = new Array();
      this.rbPrn = false;
      this.rbPdf = false;
    }
    let fkIdImpressoraPadrao = this.usuario.fkIdImpressoraPadrao;
    this.impressoraSelect = this.impressoras.find(imp => imp.id == fkIdImpressoraPadrao).nome;

    this.modal.show();
  }

  onClose() {
    this.modal.hide()
    this._cardManagerService.removeCard("modalFormatoArquivoOrdemServico");
  }

  async imprimirPrn() {
    if (this.impressoraSelect == "") {
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, "Selecione uma Impressora");
      return;
    }

    let caminhoImpressora = this.impressoras.find(imp => imp.nome == this.impressoraSelect.toString()).caminho;

    try {
      let res = await this._ordemServicoService.imprimir(this.listaOSImpressao, caminhoImpressora, this.imprimeDetalhamento);
      if (AmfUtil.validarResponse(res)) {
        this.onResultfromatoPrn();

      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private onResultfromatoPrn() {
    if (this.telaOrdemServico) {
      this.callback(true);
    } else if (this.telaListagemOrdemServico) {
      this.callback(true);
    }
  }

  async imprimirPrnResumo() {
    if (this.impressoraSelect == "") {
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, "Selecione uma Impressora");
      return;
    }

    let caminhoImpressora: String = this.impressoras.find((imp) => imp.nome == this.impressoraSelect).caminho;
    let listaImpressao: any[];
    let res;
    try {
      if (this.listaOSImpressao.length != 0) {
        res = await this._ordemServicoService.imprimirResumo(this.listaOSImpressao, caminhoImpressora, this.imprimeDetalhamento);
        listaImpressao = this.listaOSImpressao;
      } else {
        res = await this._ordemServicoService.imprimirResumoOSPorTecnico(this.listaOSImpressao, caminhoImpressora, this.imprimeDetalhamento);
        listaImpressao = this.listaTecnicoImpressao;
      }

      if (AmfUtil.validarResponse(res)) {
        this.onResultfromatoPrn();
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }

  }

  imprimirPdf() {
    //Como habilita esta opção apenas quando possui 1 item no array, pega fixo a 1a posicao
    let link: String;
    if (this.imprimeDetalhamento) {
      link = RedirectRelatorio.getEmpresa() + "/relatorio/RelatorioOrdemDeServico.php?codord=" + this.listaOSImpressao[0] + "&imprimeDetalhamento=" + this.imprimeDetalhamento;
      window.open(link.toString(), "_blank", "scrollbars=yes, resizable=yes, height=500, width=800, top=0, left=0, scrollbars='");
    } else {
      link = RedirectRelatorio.getEmpresa() + "/relatorio/RelatorioOrdemDeServico.php?codord=" + this.listaOSImpressao[0];
      window.open(link.toString(), "_blank", 'scrollbars=yes, resizable=yes, height=500, width=800, top=0, left=0, scrollbars=2');
    }

    this.onClose();

    if (this.telaOrdemServico) {
      this.callback(true);
    } else if (this.telaListagemOrdemServico) {
      this.callback(true);
    }
  }

  private setImpressora(event: any) {
    this.impressoraSelect = event
  }

  chkDetalhesDoAtendimento_clickHandler() {
    this.imprimeDetalhamento = this.ckImpimir
  }

}
