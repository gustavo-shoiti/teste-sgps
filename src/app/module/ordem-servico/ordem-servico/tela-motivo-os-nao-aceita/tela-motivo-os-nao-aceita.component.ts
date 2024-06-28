import { Component, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { MotivoOsNaoAceita } from 'src/app/model/web/motivo-os-nao-aceita';
import { MotivoOSNaoAceitaOrdemServico } from 'src/app/model/web/motivo-os-nao-aceita-ordem-servico';
import { ObservacaoMotivoOSNaoAceita } from 'src/app/model/web/observacao-motivo-os-nao-aceita';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { Usuario } from 'src/app/model/web/usuario';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { MotivoOsNaoAceitaService } from 'src/app/service/web/motivo-os-nao-aceita.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';

import { OrdemServicoComponent } from '../ordem-servico.component';
import { DateField } from '../../../../util/date-field-util';

@Component({
  selector: 'app-tela-motivo-os-nao-aceita',
  templateUrl: './tela-motivo-os-nao-aceita.component.html',
  styleUrls: ['./tela-motivo-os-nao-aceita.component.scss']
})
export class TelaMotivoOsNaoAceitaComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _row = [];
  
  _gdMotivos = new Array();
  _motivosSemAlteracao = new Array();
  _motivosOS = new Array();

  marcarTodos: boolean = false;
  fecharTelaOrdemServico: Boolean = false;
  validTxtHoras: boolean = false;

  txtHoras: String = "";
  txtObservacaoMotivoOsNaoAceita: String = "";
  observacaoMotivoOsNaoAceitaAnterior: String = "";

  telaAnterior!: OrdemServicoComponent;
  usuario: Usuario = new Usuario();
  ordemServico: OrdemServico = new OrdemServico();
  observacaoMotivoOSNaoAceita: ObservacaoMotivoOSNaoAceita = new ObservacaoMotivoOSNaoAceita();
  motivoOSNaoAceitaOrdemServico: MotivoOSNaoAceitaOrdemServico = new MotivoOSNaoAceitaOrdemServico();

  constructor(private _motivoOsNaoAceitaService: MotivoOsNaoAceitaService,
    private _notificacaoService: NotificationService,
    private _alertService: AlertService,
    private _usuarioStorageService: UsuarioStorageService) { }

  open() {
    this.modal.show();
    this.usuario = this._usuarioStorageService.get();

    this.listarObservacaoMotivo();
    this.listarMotivos();
  }

  async listarObservacaoMotivo() {
    try {
      let res = await this._motivoOsNaoAceitaService.listarObservacaoMotivoOSNaoAceita(this.ordemServico.id);
      if (AmfUtil.validarResponse(res)) {
        this.observacaoMotivoOSNaoAceita = Object.assign(ObservacaoMotivoOSNaoAceita, res.data.body)
        this.txtObservacaoMotivoOsNaoAceita = (this.observacaoMotivoOSNaoAceita.observacao != null ? this.observacaoMotivoOSNaoAceita.observacao : "");
        this.observacaoMotivoOsNaoAceitaAnterior = (this.observacaoMotivoOSNaoAceita.observacao != null ? this.observacaoMotivoOSNaoAceita.observacao : "");
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarMotivos() {
    try {
      let res = await this._motivoOsNaoAceitaService.listar([]);
      if (AmfUtil.validarResponse(res)) {
        this._gdMotivos = res.data.body;
        this._motivosSemAlteracao = res.data.body;
        this.listarMotivosOS();
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarMotivosOS() {
    try {
      let res = await this._motivoOsNaoAceitaService.listarMotivoOSNaoAceitaOrdemServico(this.ordemServico.id)
      if (AmfUtil.validarResponse(res)) {
        let _motivos: any[] = res.data.body;
        let minutos: number = 0;
        let motivosSalvos: any;
        this._gdMotivos.forEach(motivosGrid => {
          _motivos.forEach(motivoSalvos => {
            if (motivosGrid.id == motivoSalvos.fkIdMotivoOSNaoAceita) {
              motivosGrid.check = true;
              motivosGrid.minutosAnalise = motivoSalvos.minutosAnalise;
              motivosGrid.usuarioImpedimento = motivoSalvos.usuarioImpedimento;
              motivosGrid.dataImpedimento = motivoSalvos.dataImpedimento;
              if (Number(motivoSalvos.minutosAnalise) > 0) {
                minutos += Number(motivoSalvos.minutosAnalise);
              }
            }
            motivosSalvos = motivoSalvos;
          });
        });

        this._motivosSemAlteracao.forEach(motivosSemAlteracao => {
          _motivos.forEach(motivosSalvosSemAlteracao => {
            if (motivosSemAlteracao.id == motivosSalvosSemAlteracao.fkIdMotivoOSNaoAceita) {
              motivosSemAlteracao.check = true;
              motivosSemAlteracao.minutosAnalise = motivosSalvosSemAlteracao.minutosAnalise;
              motivosSemAlteracao.usuarioImpedimento = motivosSalvos.usuarioImpedimento;
              motivosSemAlteracao.dataImpedimento = motivosSalvos.dataImpedimento;
            }
          });
        });

        let horas: number = minutos >= 60 ? minutos / 60 : 0;
        let minuto: number = minutos % 60;
        this.txtHoras = (horas > 9 ? "" : "0") + horas.toString() + ":" + (minuto > 9 ? "" : "0") + minuto.toString();

      }
      this.atualizarCheckMarcaDesmarcaTodos();
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  atualizarCheckMarcaDesmarcaTodos() {
    let itensTotal: number = this._gdMotivos.length;
    let itens: number = 0;

    this._gdMotivos.forEach(motivo => {
      if (motivo.check) {
        itens++;
      }
    });

    if (itensTotal == itens) {
      this.marcarTodos = true;
    } else {
      this.marcarTodos = false;
    }
  }

  marcar(row: any) {
    this._gdMotivos.forEach(motivo => {
      if (motivo.id == row.id) {
        if (motivo.check) {
          motivo.check = false;
          motivo.new = true;
        } else {
          motivo.check = true;
          motivo.new = true;
        }
      }
    });
  }

  salvar() {
    let temMotivo: Boolean = false;
    let itensSelecionados: number = 0;

    this._gdMotivos.forEach(motivo => {
      if (motivo.check) {
        itensSelecionados++;
        temMotivo = true;
      }
    });

    if (!temMotivo && this._motivosSemAlteracao.length > 0) {
      this._alertService.message(NotificationConst.TITLE_ATENCAO, "Nenhum motivo selecionado. Selecione pelo menos um motivo!")
      return;
    }

    let horaMinutos = this.txtHoras.replace(":", "");
    let horaMinuto = this.txtHoras.split(":");

    if (temMotivo && this._gdMotivos.length > 0 && (Number(horaMinutos) < 1)) {
      this._alertService.message(NotificationConst.TITLE_ATENCAO, "Adicione tempo de análise!");
      this.validTxtHoras = false;
      return;
    }

    if (this._gdMotivos.length > 0) {
      let resultado: number = 0;
      let resto: number = 0;
      if (itensSelecionados > 0) {
        let horas: number = Number(horaMinuto[0]);
        resultado += horas * 60;
        let minutos: number = Number(horaMinuto[horaMinuto.length - 1]);
        resultado += minutos;
        resto = resultado % itensSelecionados;
        resultado = resultado / itensSelecionados;

      }

      let ultimoMotivo: MotivoOsNaoAceita = new MotivoOsNaoAceita();
      this._gdMotivos.forEach(motivo => {
        if (motivo.check) {
          motivo.minutosAnalise = resultado.toString();
          ultimoMotivo = motivo;
        }
      });

      if (resto > 0) {
        ultimoMotivo.minutosAnalise = (resultado + resto).toString();
      }

      this.excluirMotivoOsNaoAceita();
    }
    this.salvarObservacaoMotivoOsNaoAceita();
  }

  async excluirMotivoOsNaoAceita() {
    try {
      let res = await this._motivoOsNaoAceitaService.excluirMotivoOsNaoAceita(this.ordemServico.id)
      if (AmfUtil.validarResponse(res)) {
        this.salvarMotivoOsNaoAceita();
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async salvarObservacaoMotivoOsNaoAceita() {
    try {
      this.observacaoMotivoOSNaoAceita.fkIdOrdemServico = Number(this.ordemServico.id);
      this.observacaoMotivoOSNaoAceita.observacao = this.txtObservacaoMotivoOsNaoAceita;
      let res = await this._motivoOsNaoAceitaService.salvarObservacaoMotivoOsNaoAceita(this.observacaoMotivoOSNaoAceita);
      if (AmfUtil.validarResponse(res)) {
        let data: Date = new Date();
        let dataFormatada: String = DateField.dateToString(data, "dd-MM-yyyy") + " " + data.getHours() + ":" + data.getMinutes() + ":" + data.getSeconds()
        if (this.txtObservacaoMotivoOsNaoAceita.length > 0 && this.observacaoMotivoOsNaoAceitaAnterior.length > 0 && (this.txtObservacaoMotivoOsNaoAceita != this.observacaoMotivoOsNaoAceitaAnterior.toString())) {
          if (this.telaAnterior.txtDetalhesDoAtendimento.length > 0) {
            this.telaAnterior.txtDetalhesDoAtendimento = "<strong>" + this.usuario.login + ": (" + dataFormatada + ") </strong>\n" + this.txtObservacaoMotivoOsNaoAceita + "\n\n" + this.telaAnterior.txtDetalhesDoAtendimento;
          } else {
            this.telaAnterior.txtDetalhesDoAtendimento = this.usuario.login + ": (" + dataFormatada + ") \n" + this.txtObservacaoMotivoOsNaoAceita;
          }
        }

        if (this.txtObservacaoMotivoOsNaoAceita.length > 0 && this.observacaoMotivoOsNaoAceitaAnterior.length == 0) {
          if (this.telaAnterior.txtDetalhesDoAtendimento.length > 0) {
            this.telaAnterior.txtDetalhesDoAtendimento = this.usuario.login + ": (" + dataFormatada + ") \n" + this.txtObservacaoMotivoOsNaoAceita + "\n\n" + this.telaAnterior.txtDetalhesDoAtendimento;
          } else {
            this.telaAnterior.txtDetalhesDoAtendimento = this.usuario.login + ": (" + dataFormatada + ") \n" + this.txtObservacaoMotivoOsNaoAceita;
          }
        }
      }
      this.fecharJanela();

    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  fecharJanela() {
    this.modal.hide();
    this.txtHoras = "";
    this.txtObservacaoMotivoOsNaoAceita = "";
    this.observacaoMotivoOsNaoAceitaAnterior = "";
    if (this.fecharTelaOrdemServico) {
      this.telaAnterior.salvar(true)
    }
  }

  async salvarMotivoOsNaoAceita() {
    this._motivosOS = new Array();
    let usuarioImpedimento: String = "";
    let dataAtual: Date = new Date();
    let dataImpedimento: String;

    if (this.observacaoMotivoOsNaoAceitaAnterior != this.txtObservacaoMotivoOsNaoAceita) {
      usuarioImpedimento = this.usuario.login;
      dataImpedimento = DateField.dateToString(dataAtual, "yyyy-MM-dd") + " " + dataAtual.getHours() + ":" + dataAtual.getMinutes() + ":" + dataAtual.getSeconds();
    }

    this._gdMotivos.forEach(motivo => {
      motivo.check = motivo.check ? true : false;
    });

    this._gdMotivos.forEach(motivo => {
      this._motivosSemAlteracao.forEach(motivoSemAlteracao => {
        if (motivo.id == motivoSemAlteracao.id && motivo.new) {
          usuarioImpedimento = this.usuario.login;
          dataImpedimento = DateField.dateToString(dataAtual, "yyyy-MM-dd") + " " + dataAtual.getHours() + ":" + dataAtual.getMinutes() + ":" + dataAtual.getSeconds();
        }
      });

      if (motivo.check) {
        this.motivoOSNaoAceitaOrdemServico = new MotivoOSNaoAceitaOrdemServico();
        this.motivoOSNaoAceitaOrdemServico.fkIdOrdemServico = this.ordemServico.id;
        this.motivoOSNaoAceitaOrdemServico.fkIdMotivoOSNaoAceita = motivo.id;
        this.motivoOSNaoAceitaOrdemServico.minutosAnalise = motivo.minutosAnalise;
        this.motivoOSNaoAceitaOrdemServico.usuarioImpedimento = usuarioImpedimento != "" ? usuarioImpedimento : motivo.usuarioImpedimento;
        this.motivoOSNaoAceitaOrdemServico.dataImpedimento = dataImpedimento != null ? dataImpedimento : motivo.dataImpedimento;
        this._motivosOS.push(this.motivoOSNaoAceitaOrdemServico);
      }
    });

    try {
      await this._motivoOsNaoAceitaService.salvarMotivoOsNaoAceita(this._motivosOS)
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }

  }

  minutosAnalise_labelFunction(minutos: String) {
    if (Number(minutos) > 0) {
      let horas = Number(minutos) / 60;
      let minuto = Number(minutos) % 60;
      return this.formatHora(Number(horas)) + ":" + this.formatHora(Number(minuto));
    }
    return "00:00";
  }

  formatHora(horasMinutos: number) {
    let retorno = "00";
    if (horasMinutos > 0) {
      let horaFormatada = horasMinutos.toString().slice(0, horasMinutos.toString().indexOf(".") < 0 ? horasMinutos.toString().length : horasMinutos.toString().indexOf("."));
      retorno = Number(horaFormatada) <= 9 ? '0' + horaFormatada : horaFormatada;
    }
    return retorno;

  }

  marcaDesmarcaTodos() {
    if (this.marcarTodos) {
      this.marcarTodos = false;
      this._gdMotivos.forEach(motivosMarcados => {
        motivosMarcados.check = false;
      });
    } else {
      this.marcarTodos = true;
      this._gdMotivos.forEach(motivosMarcados => {
        motivosMarcados.check = true;
      });
    }
  }

}
