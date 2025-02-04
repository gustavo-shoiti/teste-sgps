import { Component, Input, ViewChild } from "@angular/core";
import { Treinamento } from "src/app/model/web/treinamento";
import { CardmanagerService } from "src/app/service/sgps/cardmanager.service";
import { NotificationService } from "src/app/service/shared/notification.service";
import { AgendamentoTecnicoMultiploService } from "src/app/service/web/agendamento-tecnico-multiplo.service";
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { NovoTreinamentoComponent } from "../novo-treinamento/novo-treinamento.component";
import { AgendamentoGeral } from "src/app/model/web/agendamento-geral";

@Component({
  selector: 'app-modal-status-agendamentos',
  templateUrl: './modal-status-agendamentos.component.html',
  styleUrls: ['./modal-status-agendamentos.component.scss']
})
export class ModalStatusAgendamentosComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;
  @Input() novoTreinamento!: NovoTreinamentoComponent;
  @Input() treinamento!: Treinamento;
  titulo: string = "Status agendamentos";
  _gdDados = new Array();

  agendamentosAgregados: any = {
    instrutor: {
      agendamentoTreinamento: { salvo: [], conflito: [], aberto: [], comErro: [] },
      agendamentoGeral: { salvo: [], conflito: [], aberto: [], comErro: [] }
    },
    participantes: {
      agendamentoTreinamento: { salvo: [], conflito: [], aberto: [], comErro: [] },
      agendamentoGeral: { salvo: [], conflito: [], aberto: [], comErro: [] }
    }
  };

  constructor(
    private _notificationService: NotificationService,
    private _cardManagerService: CardmanagerService,
    private _agendamentoTecnicoMultiploService: AgendamentoTecnicoMultiploService
  ) {}

  open() {
    this.modal.show();
    this._cardManagerService.addCard("modalStatusAgendamentos");
    console.log('Listando treinamento no modal', this.treinamento);
    this.salvarAgendamentos();
  }

  onClose() {
    this.modal.hide();
    this._cardManagerService.removeCard("modalStatusAgendamentos");
  }

  salvarAgendamentos(): void {
    console.log('Salvando agendamentos...');
    const agendamentosInstrutor = this.enviarAgendamentos(this.treinamento.instrutores, 'instrutor');
    console.log('agendamentosInstrutor', this.treinamento.instrutores)
    const agendamentosParticipante = this.enviarAgendamentos(this.treinamento.participantes, 'participantes');
    console.log('agendamentosParticipante', this.treinamento.participantes)

    if (!agendamentosInstrutor && !agendamentosParticipante) {
      // this.novoTreinamento.limparFormulario();
      this.fecharTela();
    }
    console.log('Agendamentos salvos:', { agendamentosInstrutor, agendamentosParticipante });
    this.atualizarDataProvider();
  }

  fecharTela(): void {
    // this.novoTreinamento.limparFormulario();
  }

  private criarAgendamentos(): AgendamentoGeral[] {
    const agendamentosTecnicos: AgendamentoGeral[] = [];

    if (this.treinamento.datas.length === 0) {
      return [];
    }

    for (const data of this.treinamento.datas) {
      const agendamentoTecnico: AgendamentoGeral = {
        diasSemana: [],
        dataInicio: `${data.data} ${data.horaInicial}`,
        horaInicio: data.horaInicial,
        intervaloInicio: '',
        intervaloFim: '',
        dataFim: data.horaFinal ? `${data.data} ${data.horaFinal}` : '',
        horaFim: data.horaFinal || '',
        tempo: 0,
        ticket: 0,
        fkCodcliCadcli: Number(this.treinamento.fkCodcliCadcli),
        descricao: this.treinamento.descricao as string,
        tipo: this.treinamento.tipo as string,
        _explicitType: '',
        id: 0,
        fkIdTecnico: 0,
        fkIdWebUsuario: 0,
        fkIdControleVisita: 0,
        fkIdProspeccao: 0,
        nomeFantasiaCadCli: '',
        nomeFantasiaProspeccao: '',
        ultimaAlteracao: '',
        agendadoPor: '',
        consideraProdutividade: '',
        sprint: 0,
        consideraIndicadores: false,
        qtdeAgendamentosCriados: 0,
        eDeslocamento: false,
        mensagemErro: '',
        cidadeEstado: '',
        fkIdWebEquipe: 0,
        codigoCliente: 0,
        cliente: '',
        fkIdWebProjeto: 0,
        nomeProjeto: '',
        atividadeGeral: null,
        fkIdWebAtividadeGeral: 0,
        nomeAtividadeGeral: '',
        tecnico: '',
        nomeUsuario: '',
        funcaoUsuario: '',
        linkFuncao: '',
        curriculoUsuario: '',
        horasSprint1: 0,
        horasSprint2: 0,
        horasSprint3: 0,
        horasSprint4: 0,
        horasTotal: 0,
        tempoEmMinuto: 0,
        textoTooltip: ''
      };

      agendamentosTecnicos.push({ ...agendamentoTecnico });
    }

    console.log('Agendamentos criados:', agendamentosTecnicos);
    return agendamentosTecnicos;
  }

  private enviarAgendamentos(participantes: any[], tipo: string) {
    if (!participantes?.length) return null;
    const tecnicos = this.converterParaTabven(this.filtrarTecnicos(participantes));
    if (!tecnicos.length) return null;
    const agendamentos = this.criarAgendamentos();
    if (!agendamentos.length) return null;
    this._agendamentoTecnicoMultiploService.salvar(tecnicos, agendamentos).then(
      (response: any) => {
        console.log('Resposta ao salvar agendamentos:', response);
        this.preencherGrid(tipo, response);
      },
      (error: any) => console.error('Erro ao salvar agendamentos:', error)
    );
    return agendamentos;
  }

  private preencherGrid(papel: string, response: any): void {
    if (!response) return;

    const categorias = ['salvo', 'conflito', 'aberto', 'comErro'];
    categorias.forEach((categoria, index) => {
      this.agendamentosAgregados[papel].agendamentoGeral[categoria] = response[index] || [];
      this.agendamentosAgregados[papel].agendamentoTreinamento[categoria] = response[index] || [];
    });

    console.log('Grid preenchido para', papel, ':', this.agendamentosAgregados[papel]);
    this.atualizarDataProvider();
  }

  substituirTodos(): void {
    this.substituirConflitos('instrutor');
    this.substituirConflitos('participantes');
  }

  private substituirConflitos(tipo: string): void {
    const agendamentosConflito = this.agendamentosAgregados[tipo].agendamentoGeral.conflito;
    this.agendamentosAgregados[tipo].agendamentoGeral.conflito = [];
    this.agendamentosAgregados[tipo].agendamentoTreinamento.conflito = [];

    this._agendamentoTecnicoMultiploService.excluirPorPeriodo(agendamentosConflito).then(
      () => console.log(`Conflitos de ${tipo} removidos`),
      (error: any) => console.error(`Erro ao remover conflitos de ${tipo}:`, error)
    );
  }

  private converterParaTabven(participantes: any[]): any[] {
    return participantes.map(participante => ({
      codigo: participante.fkIdVendedor,
      nome: participante.pessoaNome,
      valorparametro: participante.valorParametro,
      nomeatividade: participante.nomeAtividade
    }));
  }

  private filtrarTecnicos(participantes: any[]): any[] {
    return participantes.filter(participante => participante.fkIdVendedor !== 0);
  }

  private atualizarDataProvider(): void {
    this._gdDados = [];
    const instrutor = this.agendamentosAgregados.instrutor.agendamentoTreinamento;
    const participantes = this.agendamentosAgregados.participantes.agendamentoTreinamento;

    ['salvo', 'conflito', 'aberto', 'comErro'].forEach(categoria => {
      this._gdDados.push(...instrutor[categoria], ...participantes[categoria]);
    });

    console.log('Data provider atualizado:', this._gdDados);
  }
}
