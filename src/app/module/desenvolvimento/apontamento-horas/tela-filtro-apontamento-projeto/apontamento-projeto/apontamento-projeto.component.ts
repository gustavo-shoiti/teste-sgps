import { Component, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ApontamentoProjetoConst } from 'src/app/const/apontamento-projeto-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { AreaCmmi } from 'src/app/model/web/area-cmmi';
import { AtividadeGeral } from 'src/app/model/web/atividade-geral';
import { Equipe } from 'src/app/model/web/equipe';
import { Feriado } from 'src/app/model/web/feriado';
import { Projeto } from 'src/app/model/web/projeto';
import { Usuario } from 'src/app/model/web/usuario';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AgendamentoGeralDesenvolvimentoService } from 'src/app/service/web/agendamento-geral-desenvolvimento.service';
import { AtividadeGeralService } from 'src/app/service/web/atividade-geral.service';
import { FeriadoService } from 'src/app/service/web/feriado.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-apontamento-projeto',
  templateUrl: './apontamentos-projeto.component.html',
  styleUrls: ['./apontamentos.scss']
})

export class ApontamentoProjetoComponent {
  @Output() close = new EventEmitter();

  @ViewChild('maskhour') maskhour!: HTMLElement;

  formulario!: FormGroup;

  equipe: Equipe = new Equipe;
  projeto: Projeto = new Projeto;
  projetoAnterior: Projeto = new Projeto;
  isCopiarProjetoAnterior = false;
  usuario: Usuario = new Usuario;
  apontamentos: AgendamentoGeral[] = [];
  feriadosProjetoAnterior: Feriado[] = [];
  feriadosProjetoAtual: Feriado[] = [];
  dataInicio: Date = new Date();
  dataFim: Date = new Date();
  exibeComponenteEquipeQualidade: boolean = false;
  totalizadores: any;
  btnQtdeHorasDia: boolean = true;
  apenasVisualizar: boolean = false;
  visible: boolean = false;

  totalizadorAgendamento: AgendamentoGeral = new AgendamentoGeral;

  _gdTotal: any[] = [];

  listaDiasFeriados: Record<string, any> = {}

  horasDiarias = "8:48";

  campos = new Array();
  sprints: Record<string, any> = {}
  datasBaseline: Record<string, any> = {}
  camposHP: Record<string, any> = {}
  mes = 0;
  ano = 0;
  tipoEquipe = "";
  atividades: AtividadeGeral[] = [];

  _gdDados: any = [];
  qtdeDiasUteisSprints = new Array();

  maskHour = [/[0-9]/, /[0-9]/, ':', /[0-9]/, /[0-9]/];

  constructor(private _usuarioStorage: UsuarioStorageService,
    private _agendamentoGeralDesenvolvimentoService: AgendamentoGeralDesenvolvimentoService,
    private _atividadeGeral: AtividadeGeralService,
    private _feriadoService: FeriadoService,
    private _notificacaoService: NotificationService,
    private _alertService: AlertService) {
    this.resetarCampos();
    this.usuario = this._usuarioStorage.get();
  }

  imgPdf_Click() {
    let idProjeto: string = this.projeto.id.toString();
    let link = environment.urlHost + "/relatorio/RelatorioApontamentoDev.php?projeto=" + idProjeto;
    window.open(link + "','','scrollbars=yes, resizable=yes, height=500, width=800, top=0, left=0, scrollbars=2'");
  }

  resetarCampos() {
    this.apontamentos = [];
    this.feriadosProjetoAnterior = [];
    this.feriadosProjetoAtual = [];
    this.campos = [];
    this.datasBaseline = {};
    this.camposHP = {};
    this.totalizadores = [];
  }

  private async listarAtividades() {

    let filtros: Filtro[] = [];

    if (this.equipe && this.equipe.semProjeto) {
      filtros.push(new Filtro(FiltroConst.ATIVIDADE_APONTAMENTO_STATUS, "A"));
    } else {
      filtros.push(new Filtro(FiltroConst.ATIVIDADE_APONTAMENTO_ID_PROJETO, this.projeto.id.toString()));
    }

    try {
      const res = await this._atividadeGeral.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.atividades = res.data.body;
        if (this.atividades) {
          this.listarApontamentos();
        }
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarApontamentos() {
    let filtros: Filtro[] = [];

    if (this.equipe && this.equipe.semProjeto) {
      filtros.push(new Filtro(FiltroConst.APONTAMENTO_DIA_DE, this.dataInicio.getFullYear() + "-" + this.dataInicio.getMonth() + "-" + this.dataInicio.getDate() + " 00:00"));
      filtros.push(new Filtro(FiltroConst.APONTAMENTO_DIA_ATE, this.dataFim.getFullYear() + "-" + this.dataFim.getMonth() + "-" + this.dataFim.getDate() + " 23:59"));
    } else {
      if (this.isCopiarProjetoAnterior) {
        filtros.push(new Filtro(FiltroConst.APONTAMENTO_ID_PROJETO, this.projetoAnterior.id.toString()));
      } else {
        filtros.push(new Filtro(FiltroConst.APONTAMENTO_ID_PROJETO, this.projeto.id.toString()));
      }
    }
    filtros.push(new Filtro(FiltroConst.APONTAMENTO_ID_USUARIO, this.usuario.id.toString()));

    try {
      const res = await this._agendamentoGeralDesenvolvimentoService.listarAgrupado(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.apontamentos = res.data.body;
      }
      this.listarFeriados();
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarFeriados() {
    this.listaDiasFeriados = {};

    const dataIn = this.dataInicio.getDate() + "/" + 12 + "/" + this.dataInicio.getUTCFullYear() + " " + "às " + this.dataInicio.getHours() + ":" + this.dataInicio.getMinutes();;
    const dataFinal = this.dataFim.getDate() + "/" + 12 + "/" + this.dataFim.getFullYear() + " " + "às " + this.dataFim.getHours() + ":" + this.dataFim.getMinutes();

    try {
      let res;
      if (this.isCopiarProjetoAnterior) {
        res = await this._feriadoService.listarParaApontamento(this.projetoAnterior.dtInicioProj, this.projetoAnterior.dtFimProj);
      } else {
        if (this.equipe && this.equipe.semProjeto) {
          res = await this._feriadoService.listarParaApontamento(dataIn, dataFinal);
        } else {
          res = await this._feriadoService.listarParaApontamento(this.projeto.dtInicioProj, this.projeto.dtFimProj);
        }
      }

      if (AmfUtil.validarResponse(res)) {
        if (this.isCopiarProjetoAnterior) {

          this.feriadosProjetoAnterior = res.data.body;
          if (this.feriadosProjetoAnterior.length > 0) {
            for (let feriados of this.feriadosProjetoAnterior) {
              let diaFeriado = this.getDataHifen(feriados.data);
              this.listaDiasFeriados[diaFeriado] = true;
            }
          }

        } else {
          this.feriadosProjetoAtual = res.data.body;
          if (this.feriadosProjetoAtual.length > 0) {
            for (let feriados of this.feriadosProjetoAtual) {
              let diaFeriado = this.getDataHifen(feriados.data);
              this.listaDiasFeriados[diaFeriado] = true;
            }
          }
        }
        if (this.equipe && this.equipe.semProjeto) {
          this.montarDadosTela(this.dataInicio, this.dataFim);
        } else {
          this.montarDadosTela(this.dataInicio, this.dataFim);
        }
      }
      
      console.log('feriados ', this.listaDiasFeriados);
      
      this.visible = true
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async montarDadosTela(dataInicioProjeto: Date, dataFinalProjeto: Date) {
    this.campos = [];
    this.sprints = [];
    this.totalizadores = [];
    let tmpDados = new Array();

    let qtdeDias1: number = 0; // Seg
    let qtdeDias2: number = 0; // Ter
    let qtdeDias3: number = 0; // Qua
    let qtdeDias4: number = 0; // Qui
    let qtdeDias5: number = 0; // Sex


    let data: Date = new Date(this.projeto.dtInicioProj);
    let diaInicio = this.projeto.dtInicioProj.split("/");;
    let diaFim = this.projeto.dtFimProj.split("/");
    let dias: number;
    if (diaInicio[1] != diaFim[1]) {
      let ultimoDiaMes = new Date(data.getFullYear(), data.getMonth() + 1, 0).getDate();
      dias = (Number(diaFim[2]) + ultimoDiaMes) - Number(diaInicio[2]);
    } else {
      dias = Number(diaFim[2]) - Number(diaInicio[2]);
    }

    let diaFinalSprint: String = "";
    let ultimoDiaMes: number = -1;

    if (this.equipe && this.equipe.semProjeto) {
      diaFinalSprint = ApontamentoProjetoConst.DIA_SABADO;
      ultimoDiaMes = dataFinalProjeto.getDate();
    } else {
      if (this.usuario.equipes[0].equipe.tipoEquipe == Equipe.EQUIPE_DESENVOLVIMENTO) {
        diaFinalSprint = this.projeto.diaBaseline;
      } else if (this.usuario.equipes[0].equipe.tipoEquipe == Equipe.EQUIPE_QUALIDADE) {
        diaFinalSprint = this.retornarDiaSemana(new Date(this.projeto.dtFimProj));
      }
    }

    let sprint: string = ApontamentoProjetoConst.CAMPO_HR1;

    if (diaFinalSprint === ApontamentoProjetoConst.DIA_SEXTA) {
      diaFinalSprint = ApontamentoProjetoConst.DIA_SABADO;
      dias++;
    }

    for (let i = 0; i <= dias; i++) {
      let dataField = this.getDataHifenComComecoMesZero(data);

      this.campos[i] = dataField;
      this.sprints[dataField] = sprint;

      if (this.retornarDiaSemana(data) === diaFinalSprint || ultimoDiaMes === data.getDate()) {
        switch (sprint) {
          case ApontamentoProjetoConst.CAMPO_HR1:
            this.camposHP[dataField] = ApontamentoProjetoConst.CAMPO_HP1;
            this.datasBaseline[ApontamentoProjetoConst.CAMPO_HP1] = dataField;
            sprint = ApontamentoProjetoConst.CAMPO_HR2;
            break;
          case ApontamentoProjetoConst.CAMPO_HR2:
            this.camposHP[dataField] = ApontamentoProjetoConst.CAMPO_HP2;
            this.datasBaseline[ApontamentoProjetoConst.CAMPO_HP2] = dataField;
            sprint = ApontamentoProjetoConst.CAMPO_HR3;
            break;
          case ApontamentoProjetoConst.CAMPO_HR3:
            this.camposHP[dataField] = ApontamentoProjetoConst.CAMPO_HP3;
            this.datasBaseline[ApontamentoProjetoConst.CAMPO_HP3] = dataField;
            sprint = ApontamentoProjetoConst.CAMPO_HR4;
            break;
          case ApontamentoProjetoConst.CAMPO_HR4:
            this.camposHP[dataField] = ApontamentoProjetoConst.CAMPO_HP4;
            this.datasBaseline[ApontamentoProjetoConst.CAMPO_HP4] = dataField;
            sprint = ApontamentoProjetoConst.CAMPO_HR5;
            break;
          case ApontamentoProjetoConst.CAMPO_HR5:
            this.camposHP[dataField] = ApontamentoProjetoConst.CAMPO_HP5;
            this.datasBaseline[ApontamentoProjetoConst.CAMPO_HP5] = dataField;
            break;
        }
      }

      let ehFeriado: boolean = false;

      if (this.listaDiasFeriados[this.getDataHifenComComecoMesZero(data)]) {
        ehFeriado = true;
      }

      if (!ehFeriado && !this.isDomingo(data) && !this.isSabado(data)) {
        switch (sprint) {
          case ApontamentoProjetoConst.CAMPO_HR1:
            qtdeDias1++;
            break;
          case ApontamentoProjetoConst.CAMPO_HR2:
            qtdeDias2++;
            break;
          case ApontamentoProjetoConst.CAMPO_HR3:
            qtdeDias3++;
            break;
          case ApontamentoProjetoConst.CAMPO_HR4:
            qtdeDias4++;
            break;
          case ApontamentoProjetoConst.CAMPO_HR5:
            qtdeDias5++;
            break;
        }
      }

      data.setDate((data.getDate() + 1));
    }
    this.qtdeDiasUteisSprints = [qtdeDias1, qtdeDias2, qtdeDias3, qtdeDias4, qtdeDias5];

    this.totalizadores = await this.prepararTotalizadores(this.totalizadores);

    for (let ativ of this.atividades) {
      let item: Record<string, any> = {}
      let area: AreaCmmi = new AreaCmmi();

      area.sigla = "";

      if (ativ.areaCmmi == null)
        ativ.areaCmmi = area;

      item[ApontamentoProjetoConst.CAMPO_ATIVIDADE] = ativ;
      item[ApontamentoProjetoConst.CAMPO_HP1] = "";
      item[ApontamentoProjetoConst.CAMPO_HP2] = "";
      item[ApontamentoProjetoConst.CAMPO_HP3] = "";
      item[ApontamentoProjetoConst.CAMPO_HP4] = "";
      item[ApontamentoProjetoConst.CAMPO_HP5] = "";

      item[ApontamentoProjetoConst.CAMPO_HR1] = "";
      item[ApontamentoProjetoConst.CAMPO_HR2] = "";
      item[ApontamentoProjetoConst.CAMPO_HR3] = "";
      item[ApontamentoProjetoConst.CAMPO_HR5] = "";

      for (let k: number = 0; k < this.campos.length; k++) {
        item[this.campos[k].toString()] = "";
      }

      item[ApontamentoProjetoConst.CAMPO_HPTOTAL] = "";
      item[ApontamentoProjetoConst.CAMPO_HRTOTAL] = "";

      let excluirApontamentos: Array<Object> = new Array<Object>();

      for (const apon of this.apontamentos) {
        let diaApon = apon.dataInicio.split(" ")[0];
        let dia = this.getDataHifenAdicionandoUmDiaeMes(new Date(diaApon));


        let aponFim = apon.dataFim ? apon.dataFim.split(" ")[1] : "00:00:00";
        if (apon.fkIdWebAtividadeGeral === ativ.id && apon.tipo === ApontamentoProjetoConst.TP_REALIZADO
          && aponFim !== "00:00:00") {
          item[dia] = this.transformarMinutosEmHoraString(apon.tempo);
          let sprintDia = this.sprints[dia];
          item[sprintDia] = this.transformarMinutosEmHoraString(this.somarMinutos(item[sprintDia], apon.tempo));
          item[ApontamentoProjetoConst.CAMPO_HRTOTAL] = this.transformarMinutosEmHoraString(this.somarMinutos(item[ApontamentoProjetoConst.CAMPO_HRTOTAL], apon.tempo));
          this.totalizadores[dia] = this.transformarMinutosEmHoraString(this.somarMinutos(this.totalizadores[dia], apon.tempo));
          this.totalizadores[this.sprints[dia]] = this.transformarMinutosEmHoraString(this.somarMinutos(this.totalizadores[this.sprints[dia]], apon.tempo));
          this.totalizadores[ApontamentoProjetoConst.CAMPO_HRTOTAL] = this.transformarMinutosEmHoraString(this.somarMinutos(this.totalizadores[ApontamentoProjetoConst.CAMPO_HRTOTAL], apon.tempo));

          excluirApontamentos.push(apon);
        } else if (apon.fkIdWebAtividadeGeral === ativ.id && apon.tipo === ApontamentoProjetoConst.TP_PLANEJADO) {
          let minutosHorasItemHPTotal: number = this.somarMinutos(item[ApontamentoProjetoConst.CAMPO_HPTOTAL], apon.tempo);
          item["hp" + apon.sprint] = this.transformarMinutosEmHoraString(apon.tempo);
          item[ApontamentoProjetoConst.CAMPO_HPTOTAL] = this.transformarMinutosEmHoraString(minutosHorasItemHPTotal);

          let txtHora;
          let indexTxtHora = "hp" + apon.sprint;
          txtHora = item[indexTxtHora];

          if (this.isCopiarProjetoAnterior && txtHora != "") {
            this.salvar(item, "hp" + apon.sprint.toString(), txtHora);
          }
          this.totalizadores["hp" + apon.sprint] = this.transformarMinutosEmHoraString(this.somarMinutos(this.totalizadores["hp" + apon.sprint], apon.tempo));
          this.totalizadores[ApontamentoProjetoConst.CAMPO_HPTOTAL] = this.transformarMinutosEmHoraString(this.somarMinutos(this.totalizadores[ApontamentoProjetoConst.CAMPO_HPTOTAL], apon.tempo));

          excluirApontamentos.push(apon);
        }
      }
      tmpDados.push(item);
    }

    if (this.isCopiarProjetoAnterior && (this.feriadosProjetoAnterior.length > 0 || this.feriadosProjetoAtual.length > 0)) {
      let sprintsProjetoAtualComFeriado: String = this.verificarSprintsComFeriado(this.projeto, this.feriadosProjetoAtual);
      let sprintsProjetoAnteriorComFeriado: String = this.verificarSprintsComFeriado(this.projetoAnterior, this.feriadosProjetoAnterior);
      let mensagemAlerta: string = "Revisar planejamento pois projeto Anterior/Atual possui feriado!\n\n\nProjeto Atual: " + this.projeto.milestoneAtivo + "\n" + sprintsProjetoAtualComFeriado + "\nProjeto anterior: " + this.projetoAnterior.milestoneAtivo + "\n" + sprintsProjetoAnteriorComFeriado;
      this._alertService.message("Atenção! Existe feriado no projeto Atual/Anterior.", mensagemAlerta);
    }

    this._gdDados = tmpDados;
    this.btnQtdeHorasDia = !this.apenasVisualizar;
    this.isCopiarProjetoAnterior = false;
    this._gdTotal = [];
    this._gdTotal.push(this.totalizadores)
  }

  private getDataHifenComComecoMesZero(data: Date) {
    let retorno;
    let dia;
    let mes;

    if (data.getDate() < 10) {
      dia = "0" + (data.getDate());
    } else {
      dia = (data.getDate());
    }
    if (data.getMonth() < 9) {
      mes = "0" + (data.getMonth() + 1);
    } else {
      mes = (data.getMonth() + 1);
    }
    return data.getFullYear() + "-" + mes + "-" + dia;
  }

  private getDataHifen(data: string) {
    let retorno = data.split("/");
    let dia = retorno[0];
    let mes = retorno[1];
    return retorno[2] + "-" + mes + "-" + dia;
  }

  private getDataHifenAdicionandoUmDiaeMes(data: Date) {

    let ultimoDiaMes = new Date(data.getFullYear(), data.getMonth() + 1, 0).getDate();
    let retorno;
    let dia;
    let mes;
    if (data.getDate() == ultimoDiaMes) {
      dia = "0" + 1
      if (data.getMonth() < 9) {
        mes = "0" + (data.getMonth() + 2);
      } else {
        mes = (data.getMonth() + 2);
      }
      return data.getFullYear() + "-" + mes + "-" + dia;

    } else if (data.getDate() < 9) {
      dia = "0" + (data.getDate() + 1);
    } else {
      dia = (data.getDate() + 1);
    }
    if (data.getMonth() < 9) {
      mes = "0" + (data.getMonth() + 1);
    } else {
      mes = (data.getMonth() + 1);
    }
    return data.getFullYear() + "-" + mes + "-" + dia;
  }

  arrendondarHoraMinutos(horaMinuto: any) {
    if (horaMinuto) {
      let retorno = Math.round(horaMinuto);
      return retorno;
    }
    return 0;
  }

  somarMinutos(somaMinutos1: any, somaMinutos2: any): number {

    if (somaMinutos1 && typeof somaMinutos1 === "string") {
      somaMinutos1 = Number(this.transformarHorasEmMinutos(somaMinutos1));
    }

    if (somaMinutos2 && typeof somaMinutos2 === "string") {
      somaMinutos2 = Number(this.transformarHorasEmMinutos(somaMinutos2));
    }

    return somaMinutos1 + somaMinutos2;
  }

  private transformarHorasEmMinutos(hora: String): number {
    let resultado = 0;
    if (hora == null || hora == "") {
      return resultado;
    }
    let horaMinuto = hora.split(":");

    if (horaMinuto.length > 1) {
      let horas = Number(horaMinuto[0]);
      resultado += horas * 60;
    }

    let minutos = Number(horaMinuto[horaMinuto.length - 1]);
    resultado += minutos;

    return resultado;
  }

  private prepararTotalizadores(item: any): Object {
    let ativ: AtividadeGeral = new AtividadeGeral();
    ativ.nome = ApontamentoProjetoConst.TOTAL_HORAS;

    let area: AreaCmmi = new AreaCmmi();
    area.sigla = "";

    ativ.areaCmmi = area;

    item[ApontamentoProjetoConst.CAMPO_ATIVIDADE] = ativ;

    item[ApontamentoProjetoConst.CAMPO_HPTOTAL] = "";
    item[ApontamentoProjetoConst.CAMPO_HRTOTAL] = "";

    item[ApontamentoProjetoConst.CAMPO_HP1] = "";
    item[ApontamentoProjetoConst.CAMPO_HP2] = "";
    item[ApontamentoProjetoConst.CAMPO_HP3] = "";
    item[ApontamentoProjetoConst.CAMPO_HP4] = "";
    item[ApontamentoProjetoConst.CAMPO_HP5] = "";

    item[ApontamentoProjetoConst.CAMPO_HR1] = "";
    item[ApontamentoProjetoConst.CAMPO_HR2] = "";
    item[ApontamentoProjetoConst.CAMPO_HR3] = "";
    item[ApontamentoProjetoConst.CAMPO_HR4] = "";
    item[ApontamentoProjetoConst.CAMPO_HR5] = "";

    for (let i = 0; i < this.campos.length; i++) {
      let index = this.campos[i].toString();
      item[index] = "";
    }

    return item;
  }

  aplicarHorasDesenvolvimento(): void {

    if (!this.horasDiarias || this.horasDiarias == "") {
      return;
    }
    this.btnQtdeHorasDia = false;
    let horasSprint: String;
    let horasNaoDesenvolvimento = [0, 0, 0, 0, 0];
    let itemDesenvolvimento: any;
    let linha: number = 0;

    for (let i = 0; i < this._gdDados.length; i++) {
      if (this._gdDados[i][ApontamentoProjetoConst.CAMPO_ATIVIDADE].nome === ApontamentoProjetoConst.ATIVIDADE_DESENVOLVIMENTO) {
        itemDesenvolvimento = this._gdDados[i];
        linha = i;
      } else if (this._gdDados[i][ApontamentoProjetoConst.CAMPO_ATIVIDADE].nome !== ApontamentoProjetoConst.TOTAL_HORAS) {
        horasNaoDesenvolvimento[0] = this.somarMinutos(this._gdDados[i][ApontamentoProjetoConst.CAMPO_HP1], horasNaoDesenvolvimento[0]);
        horasNaoDesenvolvimento[1] = this.somarMinutos(this._gdDados[i][ApontamentoProjetoConst.CAMPO_HP2], horasNaoDesenvolvimento[1]);
        horasNaoDesenvolvimento[2] = this.somarMinutos(this._gdDados[i][ApontamentoProjetoConst.CAMPO_HP3], horasNaoDesenvolvimento[2]);
        horasNaoDesenvolvimento[3] = this.somarMinutos(this._gdDados[i][ApontamentoProjetoConst.CAMPO_HP4], horasNaoDesenvolvimento[3]);
        horasNaoDesenvolvimento[4] = this.somarMinutos(this._gdDados[i][ApontamentoProjetoConst.CAMPO_HP5], horasNaoDesenvolvimento[4]);
      }
      this.recalculaTotalizadoresTodasSprints();
    }


    for (let j = 0; j < this.qtdeDiasUteisSprints.length; j++) {
      if (this.qtdeDiasUteisSprints[j] == 0) {
        continue;
      }
      horasSprint = this.transformarMinutosEmHoraString((this.transformarHorasEmMinutos(this.horasDiarias) * this.qtdeDiasUteisSprints[j]) - horasNaoDesenvolvimento[j]);

      let txtHora: String;
      txtHora = horasSprint;

      let campoHp: string = "hp" + (j + 1);
      itemDesenvolvimento[campoHp] = horasSprint;
      this.salvar(itemDesenvolvimento, campoHp, txtHora);
    }
    this.recalculaTotalizadoresTodasSprints();
  }


  onClickCopiarProjetoAnterior() {
    this.isCopiarProjetoAnterior = true;
    this.listarAtividades();
  }

  transformarMinutosEmHoraString(somenteMinutos: number) {

    let resultado: String = "";

    if (isNaN(somenteMinutos) || somenteMinutos == 0) {
      return resultado;
    }
    let minutos: number = somenteMinutos % 60;
    let horas: number = (somenteMinutos / 60) - (minutos / 60);
    horas = this.arrendondarHoraMinutos(horas);

    resultado = (horas > 9 ? "" : "0") + horas.toString() + ":" + (minutos > 9 ? "" : "0") + minutos.toString();

    return resultado;
  }

  transformaHorasEmMinutosString(horasEMinutos: any) {
    if (horasEMinutos) {
      let horas: number = horasEMinutos.split(":")[0];
      let minutos: number = horasEMinutos.split(":")[1];

      horas = horas * 60;
      return horas + minutos;
    } else {
      return 0;
    }
  }

  limparCampos() {
    let dataAtual = new Date();

    this.formulario = new FormGroup({
      descricao: new FormControl('1', Validators.required),
      dataInicio: new FormControl('' + dataAtual.getFullYear() + '-' + dataAtual.getMonth() + '-' + dataAtual.getDate()),
      horaFim: new FormControl('1', Validators.required),
      horaInicio: new FormControl('1', Validators.required),
      fkIdWebAtividadeGeral: new FormControl('1', Validators.required),
      fkIdWebProjeto: new FormControl('1', Validators.required),
      fkIdWebUsuario: new FormControl('1', Validators.required),
      ticket: new FormControl('1', Validators.required),
    });

  }

  async onEditItem(row: any, sprint: string) {
    let txtHora = row[sprint];
    await this.salvar(row, sprint, txtHora);
    await this.recalculaTotalizadoresComSprintInformada(sprint);
  }


  private async salvar(linha: any, sprint: string, txtHora: any) {
    let item: any = linha;
    let apontamento: AgendamentoGeral = new AgendamentoGeral();


    if (txtHora.split(":").length < 2 && txtHora != "") {
      txtHora.errorString = "Formato de hora inválido!";
      // event.preventDefault();
      return;
    }

    if (this.equipe && this.equipe.semProjeto) {
      apontamento.fkIdWebProjeto = 0;
    } else {
      apontamento.fkIdWebProjeto = this.projeto.id;
    }
    if (this.usuario.equipeSelecionada != null && this.usuario.equipes[0].equipe.id) {
      apontamento.fkIdWebEquipe = this.usuario.equipes[0].equipe.id;
    }
    apontamento.fkIdWebUsuario = this.usuario.id;
    apontamento.fkIdWebAtividadeGeral = item[ApontamentoProjetoConst.CAMPO_ATIVIDADE].id;
    apontamento.consideraProdutividade = item[ApontamentoProjetoConst.CAMPO_ATIVIDADE].consideraProdutividade;

    apontamento.tempo = this.transformarHorasEmMinutos(txtHora);
    apontamento.consideraIndicadores = this.usuario.equipeSelecionada.consideraIndicadores ? this.usuario.equipeSelecionada.consideraIndicadores : this.usuario.equipes[0].consideraIndicadores;

    // item[this.sprints[sprint]] = this.somarMinutos(item[this.sprints[sprint]],(apontamento.tempo - )) calcularHoras(calcularMinutos(item[sprints[sprint]]) + apontamento.tempo - calcularMinutos(textoEditedItemRenderer));

    switch (sprint) {
      case ApontamentoProjetoConst.CAMPO_HP1:
      case ApontamentoProjetoConst.CAMPO_HP2:
      case ApontamentoProjetoConst.CAMPO_HP3:
      case ApontamentoProjetoConst.CAMPO_HP4:
      case ApontamentoProjetoConst.CAMPO_HP5:
        apontamento.tipo = ApontamentoProjetoConst.TP_PLANEJADO;
        apontamento.dataInicio = this.datasBaseline[sprint].toString() + " 00:00:00";
        apontamento.sprint = Number(sprint.charAt(sprint.length - 1));
        apontamento.fkIdTecnico = 0;
        break;
      default:
        console.error("ERRO --> switch sprint: ", sprint);
    }

    if (apontamento.tempo > 0) {
      let res = await this._agendamentoGeralDesenvolvimentoService.salvarPlanejado(apontamento);
    } else {
      await this._agendamentoGeralDesenvolvimentoService.excluirPlanejado(apontamento);
    }
  }

  async alterar(pProjeto: Projeto, pProjetoAnterior: Projeto, pUsuario: Usuario, pEquipe: Equipe,
    pMes: any, pAno: any, tipoEquipe: String = "") {
    this.carregar(pProjeto, pProjetoAnterior, pUsuario, pEquipe, pMes, pAno, tipoEquipe);
  }

  async visualizar(pProjeto: Projeto, pProjetoAnterior: Projeto, pUsuario: Usuario, pEquipe: Equipe,
    pMes: any, pAno: any, tipoEquipe: String) {
    this.carregar(pProjeto, pProjetoAnterior, pUsuario, pEquipe, pMes, pAno, tipoEquipe);
  }

  private carregar(pProjeto: Projeto, pProjetoAnterior: Projeto, pUsuario: Usuario, pEquipe: Equipe,
    pMes: any, pAno: any, tipoEquipe: any): void {

    this.alterarTelaConformeEquipe(tipoEquipe);

    this.tipoEquipe = tipoEquipe;
    this.equipe = pEquipe;
    this.projeto = pProjeto;
    this.projetoAnterior = pProjetoAnterior;
    this.usuario = pUsuario;

    this.mes = pMes;
    this.ano = pAno;

    this.dataInicio = new Date(this.ano, this.mes);
    this.dataFim = new Date(this.ano, this.mes + 1, 0);

    this.listarAtividades();
  }

  private alterarTelaConformeEquipe(tipoEquipe: string) {
    switch (tipoEquipe) {
      case Equipe.EQUIPE_DESENVOLVIMENTO: {
        this.exibeComponenteEquipeQualidade = false;
        break;
      }
      case Equipe.EQUIPE_QUALIDADE: {
        this.exibeComponenteEquipeQualidade = true;
        break;
      }
      default: {
        this.exibeComponenteEquipeQualidade = false;
        break;
      }
    }
  }

  isDomingo(data: Date): Boolean {
    if (data != null) {
      return data.getDay() == 0;
    }

    throw new Error("Data não pode ser nula!");
  }

  isSegunda(data: Date): Boolean {
    if (data != null) {
      return data.getDay() == 1;
    }

    throw new Error("Data não pode ser nula!");
  }

  isSabado(data: Date): Boolean {
    if (data != null) {
      return data.getDay() == 6;
    }

    throw new Error("Data não pode ser nula!");
  }

  retornarDiaSemana(data: Date): String {
    if (data != null) {
      let diasSemana: Array<String> = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];

      return diasSemana[data.getDay()];
    }

    throw new Error("Data não pode ser nula!");
  }


  private verificarSprintsComFeriado(projeto: Projeto, feriadosProjeto: Array<Feriado>): String {
    let sprintsComFeriado: String = "";
    let dataInicio: Date = new Date(projeto.dtInicioProj);
    let dataFim = new Date(projeto.dtFimProj);
    let sprint = 1;
    let dias = this.diasDeDiferenca(dataInicio, dataFim);

    let diaFinalSprint: String = "";
    let ultimoDiaMes = -1;

    if (this.equipe && this.equipe.semProjeto) {
      diaFinalSprint = ApontamentoProjetoConst.DIA_SABADO;
      ultimoDiaMes = Number(this.daysInMonth(dataInicio));
    } else {
      if (this.tipoEquipe == Equipe.EQUIPE_DESENVOLVIMENTO) {
        diaFinalSprint = projeto.diaBaseline;
      } else if (this.tipoEquipe == Equipe.EQUIPE_QUALIDADE) {
        diaFinalSprint = this.retornarDiaSemana(this.dataFim);
      }
    }

    for (let i = 0; i <= dias; i++) {
      for (let feriado of feriadosProjeto) {
        if (feriado.data == dataInicio.toString()) {
          sprintsComFeriado += "   Sprint " + sprint + "\n      Feriado: " + dataInicio + " " + feriado.descricao + "\n";
        }
      }

      if (this.retornarDiaSemana(this.dataInicio) == diaFinalSprint) {
        sprint++;
      }
      dataInicio = this.adicionarDias(dataInicio, 1);
    }
    return sprintsComFeriado;
  }

  diasDeDiferenca(inicio: Date, fim: Date) {
    const MILISEGUNDO_DIA = 1000 * 60 * 60 * 24;
    return this.tempoDeDiferenca(inicio, fim, MILISEGUNDO_DIA);
  }

  private tempoDeDiferenca(inicio: Date, fim: Date, milisegundosTempo: number) {
    let diferenca;

    if (inicio == null || fim == null) {
      throw new Error("Datas não podem ser nulas!");
    }

    diferenca = Math.ceil((fim.getTime() - inicio.getTime()) / milisegundosTempo);

    return diferenca;
  }

  adicionarDias(data: Date, dias: number): Date {
    const MILISEGUNDO_DIA = 1000 * 60 * 60 * 24;
    const MILISEGUNDO_MINUTO = 1000 * 60;

    let proxData: Date = new Date(data.getTime() + (dias * MILISEGUNDO_DIA));

    // Validação para alteração de timezone:
    // Verão para Normal: 01/01/2014 00:00:00 +1 dia = 01/01/2014 23:00:00 + 1h = 02/01/2014
    // ---
    // Normal para Verão: 01/01/2014 00:00:00 +1 dia = 02/01/2014 01:00:00. Não é possivel voltar a hora pois nesta condiçao irá voltar o dia para 01/01/2014 23:00:00
    let milisegundosDiferencaFusoHorario: number = ((proxData.getTimezoneOffset() - data.getTimezoneOffset()) * MILISEGUNDO_MINUTO);
    if (milisegundosDiferencaFusoHorario > 0) {
      proxData.setTime(proxData.getTime() + milisegundosDiferencaFusoHorario);
    } else if (milisegundosDiferencaFusoHorario < 0) {
      if (proxData.getDate() == new Date(proxData.getTime() + milisegundosDiferencaFusoHorario).getDate()) {
        proxData.setTime(proxData.getTime() + milisegundosDiferencaFusoHorario);
      }
    }
    data.setTime(proxData.getTime());
    return data;
  }

  daysInMonth(date: Date): Number {
    const d = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    return d.getDate();
  }

  retornarDataComBarrasMostrarTela(data: string) {
    let retorno = data.split("-");
    return retorno[2] + "/" + retorno[1] + "/" + retorno[0]
  }

  verificarDiaParaStyle(dia: number) {
    if (new Date(dia).getDay() == 5) {
      return 'tdSabado';
    } else if (new Date(dia).getDay() == 6) {
      return 'tdDomingo';
    } else if (this.listaDiasFeriados[dia]) {
      return 'tdDomingo';
    } else {
      return 'td-10'
    }
  }

  recalculaTotalizadoresTodasSprints() {
    for (let i = 1; i < 6; i++) {
      this.recalculaTotalizadoresComSprintInformada("hp" + i);
    }
  }

  private recalculaTotalizadoresComSprintInformada(sprint: any) {
    let totalHoras = 0;
    for (const apon of this._gdDados) {
      totalHoras += this.transformarHorasEmMinutos(apon[sprint])
    }
    this.totalizadores[sprint] = this.transformarMinutosEmHoraString(totalHoras);
    this._gdDados[sprint] = this.totalizadores[sprint];
  }

  closed() {
    this.visible = false;
  }
}
