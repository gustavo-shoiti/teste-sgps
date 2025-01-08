import { Component, HostListener, ViewChild } from '@angular/core';
import { Treinamento } from 'src/app/model/web/treinamento';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { StringUtil } from '../../../../util/string-util';
import { Cliente } from 'src/app/model/sgps/cliente';
import { InstituicaoTreinamentoService } from 'src/app/service/web/instituicao-treinamento.service';
import { Option } from 'src/app/model/shared/option';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { FormGroup } from '@angular/forms';
import { InstituicaoTreinamento } from 'src/app/model/web/instituicao-treinamento';
import { NgSelectComponent } from '@ng-select/ng-select';
import { Filtro } from 'src/app/model/filtro/filtro';
import { SalaService } from 'src/app/service/web/sala.service';
import { Sala } from 'src/app/model/web/sala';
import { ModalListagemClientePesquisaComponent } from 'src/app/component/modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';
import { NovaOrdemServicoComponent } from 'src/app/module/ordem-servico/nova-ordem-servico/nova-ordem-servico.component';
import { HomeComponent } from 'src/app/component/home/home.component';
import { ListagemUsuarioComponent } from 'src/app/module/geral/usuarios/listagem-usuario/listagem-usuario.component';
import { TreinamentoService } from 'src/app/service/web/treinamento.service';
import { PessoaService } from 'src/app/service/web/pessoa.service';
import { Pessoa } from 'src/app/model/web/pessoa';

@Component({
  selector: 'app-novo-treinamento',
  templateUrl: './novo-treinamento.component.html',
  styleUrls: ['./novo-treinamento.component.scss']
})
export class NovoTreinamentoComponent {

  @ViewChild('modalListagem') modalListagem!: ModalListagemClientePesquisaComponent;
  @ViewChild('cmbTecnico') cmbTecnico!: NgSelectComponent;
  @ViewChild('novaOrdemServico', { static: false }) novaOrdemServico!: NovaOrdemServicoComponent;
  @ViewChild('listagemUsuario', { static: false }) listagemUsuario!: ListagemUsuarioComponent


  formulario!: FormGroup;
  visible = false;
  treinamentoTabs = 'modulo';
  cardName: string = "novo-treinamento"

  eCopia: Boolean = false;
  nomeFantasia: string = ""
  usuarioEParticipante: Boolean = false;
  usuarioEInstrutor: Boolean = false;
  treinamento: Treinamento = new Treinamento();
  // telaAnterior: TelaListagemTreinamento;
  cmbInstituicoes = new Array();
  cmbLocaisTreinamento = new Array();
  _cmbInstrutor = new Array();
  _cmbParticipante = new Array;
  _cmbModulo = new Array;
  cmbLocalTreinamento = new Array();
  _gdParticipante = new Array;
  _gdData = new Array;
  _gdDataInicial = new Array;
  _gdModulo = new Array;

  idPerguntaInstrutor1: number = 0;
  idPerguntaInstrutor2: number = 0;
  idPerguntaInstrutor3: number = 0;

  participantesConcluido = new Array;
  cliente!: Cliente;

  // pnlTelaListagemClientePesquisa: TelaListagemClientePesquisa;
  oldIndexCmbInstituicao!: number;
  idLocal!: number;

  clienteLiberado: Boolean = false;
  ultimoInstrutor: string = "";
  ultimoParticipante: String = "";
  // treinamentoAvaliacao: TreinamentoAvaliacao = new TreinamentoAvaliacao();
  // treinamentoInstrutorRespostas: TreinamentoInstrutorRespostas = new TreinamentoInstrutorRespostas();
  respondido: Boolean = false;
  isModalOpen: boolean = false;

  constructor(
    private _cardManagerService: CardmanagerService,
    private _instituicaoService: InstituicaoTreinamentoService,
    private _notificationService: NotificationService,
    private _salaService: SalaService,
    private _homeComponent: HomeComponent,
    private _treinamentoService: TreinamentoService,
    private _pessoasService: PessoaService

  ) { }

  ngOnInit() {
    this.listarInstituicaoTreinamento();
    this.listarLocalTreinamento();
    this.listarInstrutor();
  }

  open() {
    this.visible = true;
  }

  closed() {
    this.visible = false;
  }

  pesquisa() {
    this._homeComponent.listagemUsuario.open();
    this.modalListagem.loadClienteService();
    this.isModalOpen = true;
  }

  novaInstituicao() {
    this._homeComponent.instituicaoTreinamento.open();
    this._cardManagerService.addCard("instituicao-treinamento");
  }

  listagemOrdemServico() {
    this._homeComponent.listagemOrdemServico.open();
    //Tem que abrir já listando as ultimas O.S abertas
  }

  novaPessoa() {
    this._homeComponent.pessoa.open();
  }


  async listarInstrutor() {
    try {
      const res = await this._pessoasService.listar([]);

      if (res && res.length > 0) {
        this._cmbInstrutor = res.map((pessoa: Pessoa) => ({
          label: `${pessoa.nome} - ${pessoa.nomefanCadcli}`,
          value: pessoa.id,
        }));

        if (this.formulario) {
          this.formulario.controls['cmbInstrutor']?.markAsTouched();
        }
      } else {
        console.warn('Nenhum instrutor encontrado');
      }
    } catch (error: any) {
      console.error('Erro ao listar instrutores', error);
      this._notificationService.error('Erro', 'Falha ao listar instrutores.');
  }}

  async listarInstituicaoTreinamento() {
    try {
      const res = await this._instituicaoService.listar([]);

      if (res && res.length > 0) {
        this.cmbInstituicoes = res.map((instituicao: InstituicaoTreinamento) => ({
          label: instituicao.nome,
          value: instituicao.id,
        }));

        if (this.formulario) {
          this.formulario.controls['cmbInstituicao'].markAsTouched();
        }
      } else {
        console.warn('Nenhuma instituição encontrada');
      }
    } catch (error: any) {
      console.error('Erro ao listar instituições', error);
      this._notificationService.error('Erro', 'Falha ao listar instituições.');
    }
  }

  private async listarLocalTreinamento() {
    try {
      const filtros: Filtro[] = [new Filtro('SALA_ATIVA', 'null')];

      const res = await this._salaService.listar(filtros);

      if (res && res.length > 0) {
        this.cmbLocaisTreinamento = res.map((local: Sala) => ({
          label: local.descricao,
          value: local.id,
        }));

        if (this.idLocal) {
          const localSelecionado = this.cmbLocaisTreinamento.find(
            (local) => local.value === this.idLocal
          );
          if (localSelecionado) {
            this.formulario.controls['cmbLocal'].setValue(localSelecionado.value);
          }
        }
      } else {
        console.warn('Nenhum local de treinamento encontrado');
      }
    } catch (error: any) {
      console.error('Erro ao listar locais de treinamento', error);
    }
  }



  cmbInstituicao_KeyDown() {
    //implementar
  }

  cmbLocal_KeyDown() {
    //implementar
  }

  cmbInstrutor_KeyDown(){
    //implementar
  }

  customSearch(term: string, item: Option) {
    return StringUtil.filterNgSelect(term, item);
  }


  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.visible && this._cardManagerService.getLastCard() === this.cardName)
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.onClose();
        return;
      }
  }

  onClose() {
    this._cardManagerService.removeCard(this.cardName);
    this.visible = false;
  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
