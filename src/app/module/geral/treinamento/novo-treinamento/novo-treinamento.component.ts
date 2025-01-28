import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Treinamento } from 'src/app/model/web/treinamento';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { StringUtil } from '../../../../util/string-util';
import { Cliente } from 'src/app/model/sgps/cliente';
import { InstituicaoTreinamentoService } from 'src/app/service/web/instituicao-treinamento.service';
import { Option } from 'src/app/model/shared/option';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { InstituicaoTreinamento } from 'src/app/model/web/instituicao-treinamento';
import { NgSelectComponent } from '@ng-select/ng-select';
import { Filtro } from 'src/app/model/filtro/filtro';
import { SalaService } from 'src/app/service/web/sala.service';
import { Sala } from 'src/app/model/web/sala';
import { HomeComponent } from 'src/app/component/home/home.component';
import { TreinamentoService } from 'src/app/service/web/treinamento.service';
import { PessoaService } from 'src/app/service/web/pessoa.service';
import { Pessoa } from 'src/app/model/web/pessoa';
import { NotificationConst } from 'src/app/const/notification-const';
import { ModalListagemClientePesquisaComponent } from 'src/app/component/modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { Usuario } from 'src/app/model/web/usuario';
import { AlertConst } from 'src/app/const/alert-const';
import { ModuloService } from 'src/app/service/sgps/modulo.service';
import { Modatp } from 'src/app/model/sgps/modatp';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { DateField } from 'src/app/util/date-field-util';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { ListagemOrdemServicoComponent } from 'src/app/module/ordem-servico/listagem-ordem-servico/listagem-ordem-servico.component';
import { AlertService } from 'src/app/service/shared/alert.service';
import { OSManagerService } from 'src/app/service/sgps/osmanager.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-novo-treinamento',
  templateUrl: './novo-treinamento.component.html',
  styleUrls: ['./novo-treinamento.component.scss'],
})
export class NovoTreinamentoComponent {
  @ViewChild('cmbTecnico') cmbTecnico!: NgSelectComponent;
  @ViewChild('modalListagemClientePesquisa') modalListagemClientePesquisa!: ModalListagemClientePesquisaComponent;
  @ViewChild('listagemOrdemServico') listagemOrdemServico!: ListagemOrdemServicoComponent;
  @ViewChild('HTMLInstituicao ', { static: false }) HTMLInstituicao!: NgSelectComponent;
  @ViewChild('txtOSHTML ', { static: false }) txtOSHTML!: ElementRef;

  @ViewChild('cmbLocal ', { static: false }) cmbLocal!: NgSelectComponent;
  @ViewChild('HTMLCliente1 ', { static: false }) HTMLCliente1!: ElementRef;
  @ViewChild('txtCliente2 ', { static: false }) txtCliente2!: ElementRef;
  @ViewChild('cmbInstrutor ', { static: false })
  cmbInstrutor!: NgSelectComponent;
  txtDescricaoServicos!: ElementRef;

  formulario!: FormGroup;
  formularioAbas!: FormGroup;

  dataAtual = new Date;
  horaAtual: string = ""
  abaSelecionada: string = '';
  codigoPesquisa: number = 0;
  visible = false;
  treinamentoTabs = 'modulo';
  cardName: string = 'novo-treinamento';

  ckPlanejado: string = 'R';
  txtClientePendencia: string = '';
  eCopia: Boolean = false;
  nomeFantasia: string = '';
  usuarioEParticipante: Boolean = false;
  usuarioEInstrutor: Boolean = false;
  treinamento: Treinamento = new Treinamento();
  private osIdSubscription!: Subscription;
  // telaAnterior: TelaListagemTreinamento;

  cmbInstituicoes = new Array();
  cmbLocaisTreinamento = new Array();
  _cmbInstrutor = new Array();
  _cmbParticipante = new Array();
  _cmbModulo = new Array();
  _gdParticipante = new Array();
  _gdData = new Array();
  _gdModulo = new Array();
  _gdDataInicial = new Array();

  idPerguntaInstrutor1: number = 0;
  idPerguntaInstrutor2: number = 0;
  idPerguntaInstrutor3: number = 0;

  participantesConcluido = new Array();
  cliente!: Cliente;
  usuario: Usuario = new Usuario();

  // pnlTelaListagemClientePesquisa: TelaListagemClientePesquisa;
  oldIndexCmbInstituicao!: number;
  idLocal!: number;

  clienteLiberado: Boolean = false;
  ultimoInstrutor: string = '';
  ultimoParticipante: String = '';
  // treinamentoAvaliacao: TreinamentoAvaliacao = new TreinamentoAvaliacao();
  // treinamentoInstrutorRespostas: TreinamentoInstrutorRespostas = new TreinamentoInstrutorRespostas();
  respondido: Boolean = false;
  isModalOpen: boolean = false;
  apenasVisualizar: boolean = false;
  abasDesabilitadas: boolean = true;


  titulo: string = '';

  constructor(
    private _cardManagerService: CardmanagerService,
    private _instituicaoService: InstituicaoTreinamentoService,
    private _notificationService: NotificationService,
    private _salaService: SalaService,
    private _homeComponent: HomeComponent,
    private _treinamentoService: TreinamentoService,
    private _pessoasService: PessoaService,
    private _usuario: UsuarioStorageService,
    private _moduloService: ModuloService,
    private _utilitarioService: UtilitarioService,
    private _ordemservicoService: OrdemServicoService,
    private _alertService: AlertService,
    private ordemServicoService: OrdemServicoService,
    private _osManagerService: OSManagerService
  ) {
    this.usuario = _usuario.get();
    console.log('Usuário logado', this._usuario.set);
  }

  ngOnInit() { }

  open() {
    this.titulo = 'Novo Treinamento';
    this.visible = true;
    this.abasDesabilitadas = true;
    this.listarInstituicaoTreinamento();
    this.listarLocalTreinamento();
    this.listarInstrutor();
    this.listarModuloProduto();
    this.carregarFormulario();
    this.setaDadosPorPadrao();
    this.abaSelecionada = 'tabDatas' + this.codigoPesquisa;
    this._cardManagerService.addCard('novo-treinamento');
    this.carregarTreinamentos();
    this.osIdSubscription = this._osManagerService.getOSIdObservable().subscribe((id) => {
      if (id) {
        this.formulario.controls['txtOSHTML'].setValue(id);
        this.listaOrdemServico();
        this.abasDesabilitadas = false;
      }
    });

    // setTimeout(() => {
    //   this.HTMLInstituicao.focus();
    // }, 100);
  }

  closed() {
    this.visible = false;
  }

  carregarFormulario() {
    this.formulario = new FormGroup({
      cmbInstituicao: new FormControl('', Validators.required),
      txtOSHTML: new FormControl('', Validators.required),
      cmbLocal: new FormControl('', Validators.required),
      txtCliente1: new FormControl('', Validators.required),
      txtCliente2: new FormControl('', Validators.required),
      cmbInstrutor: new FormControl('', Validators.required),
      txtDescricaoServicos: new FormControl('', Validators.required),
      ckPlanejado: new FormControl(false),
    });

    this.formulario.get('ckPlanejado')?.valueChanges.subscribe((checked: boolean) => {
      this.ckPlanejado = checked ? 'P' : 'R';
    });

    this.formularioAbas = new FormGroup({
      _gdData: new FormControl (''),
      data: new FormControl('', Validators.required),
      horaInicial: new FormControl('', Validators.required),
      intervaloInicio: new FormControl(''),
      intervaloFim: new FormControl(''),
      horaFinal: new FormControl('', Validators.required),

      // ---
      _cmbParticipante: new FormControl('', Validators.required),
      // ---
      _cmbModulo: new FormControl('', Validators.required),
    });
  }

  carregarTreinamentos() {
    this._treinamentoService.listar([])
    console.log('Lista de treinamentos:', this._treinamentoService.listar([])
    );

    console.error('Erro ao listar treinamentos:');
  }


  pesquisaCliente(value: string) {
    switch (value) {
      case 'CLIENTE_PESQUISA_CODIGO':
        this.modalListagemClientePesquisa.filtroSelecionado =
          FiltroConst.CLIENTE_PESQUISA_CODIGO;
        this.modalListagemClientePesquisa.textoFiltro =
          this.formulario.controls['txtCliente1'].value;
        this.modalListagemClientePesquisa.open();
        this.modalListagemClientePesquisa.loadClienteService();
        break;
      case 'CLIENTE_PESQUISA_NOME_FANTASIA':
        this.modalListagemClientePesquisa.filtroSelecionado =
          FiltroConst.CLIENTE_PESQUISA_NOME_FANTASIA;
        this.modalListagemClientePesquisa.textoFiltro =
          this.formulario.controls['txtCliente2'].value;
        this.modalListagemClientePesquisa.loadClienteService();
        this.modalListagemClientePesquisa.open();
        break;
      case 'BOTAO_PESQUISA':
        this.modalListagemClientePesquisa.open();
        this.modalListagemClientePesquisa.loadClienteService();
        this.isModalOpen = true;
        break;
    }
  }

  listaInformacaoCliente(cliente: Cliente) {
    if (cliente) {
      this.formulario.controls['txtCliente1'].setValue(cliente.cadcli.codcli10);
      this.formulario.controls['txtCliente2'].setValue(cliente.cadcli.nomefan10);

      this.listarParticipante();
    }
  }

  onCloseModal() {
    this.listaInformacaoCliente(this.modalListagemClientePesquisa.afterBuscar);
  }

  novaInstituicao() {
    this._homeComponent.instituicaoTreinamento.open();
    this._cardManagerService.addCard('instituicao-treinamento');
  }

  abrirTelaListagemOrdemServico() {
    this._homeComponent.listagemOrdemServico.open();
    this._homeComponent.listagemOrdemServico.salvarFiltroSelecionado = false;
    this._homeComponent.listagemOrdemServico.limparTudo();
    this._homeComponent.listagemOrdemServico.listar();

    const hoje = new Date();
    this._homeComponent.listagemOrdemServico.dtDataDe = DateField.dateToString(hoje, "yyyy-mm-dd");
    this._homeComponent.listagemOrdemServico.dtDataAte = DateField.dateToString(hoje, "yyyy-mm-dd");

  }

  async listaOrdemServico() {
    const codOS = this.formulario.controls['txtOSHTML'].value;

    try {
      const resultado = await this._ordemservicoService.localizar(Number(codOS));
      const descricaoOS = resultado.data.body.descricaoOS || '';
      console.log("resultado consulta OS", resultado);

      if (resultado?.data?.body?.cliente?.cadcli) {
        const cadcli = resultado.data.body.cliente.cadcli;

        this.formulario.controls['txtCliente1'].setValue(cadcli.codcli10 || '');
        this.formulario.controls['txtCliente2'].setValue(cadcli.nomefan10 || '');
        this.formulario.controls['txtDescricaoServicos'].setValue(descricaoOS);

        await this.listarParticipante();
      }

      if (this.osIdSubscription) {
        this.osIdSubscription.unsubscribe();
      } else {
        this._notificationService.warning(
          'Atenção',
          'Nenhuma Ordem de Serviço encontrada para o código informado.'
        );
      }
    } catch (error: any) {
      console.error('Erro ao localizar OS:', error);
      this._notificationService.error(
        'Erro',
        'Não foi possível localizar a Ordem de Serviço. Tente novamente.'
      );
    }
  }

  novaPessoa() {
    this._homeComponent.pessoa.open();
    this._cardManagerService.addCard('pessoas');
  }

  mudaAbaSelecionada(aba: string) {
    this.abaSelecionada = aba + this.codigoPesquisa.toString();
  }

  async dadosUsuario() {
    try {
      let res = await this._usuario.get();
      this.usuario = Object.assign(new Usuario(), res);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  validarTreinamento() {
    let formulario = this.formulario.value;

    if (!formulario.cmbInstituicao) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Instituição" é obrigatório.`);
      return;
    }
    if (!formulario.txtOSHTML) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Ordem de Serviço" é obrigatório.`);
      return;
    }
    if (!formulario.cmbLocal) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Local" é obrigatório.`);
      return;
    }
    if (!formulario.txtCliente1 || !formulario.txtCliente2) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Cliente" é obrigatório.`);
      return;
    }
    if (!formulario.cmbInstrutor) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Instrutor" é obrigatório.`);
      return;
    }
    if (!formulario.txtDescricaoServicos || formulario.txtDescricaoServicos.length < 6) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Descrição de Serviços" deve ter no mínimo 6 caracteres.`);
      return;
    }
    if (this.formularioAbas.invalid) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, 'Existem abas com campos obrigatórios não preenchidos.');
      return false;
    }
    this.salvar();
  }

  async salvar() {
    const treinamento = new Treinamento();
    const formulario = this.formulario.value;
    console.log('v1', formulario);

    try {
      const numeroOS = formulario.txtOSHTML;
      if (!numeroOS) {
        this._notificationService.error("Erro", "Número da O.S não foi informado.");
        return;
      }
      const ordemServico = await this.ordemServicoService.localizar(numeroOS);
      const ordemServicoBody = ordemServico.data.body;

      treinamento.fkIdInstituicao = formulario.cmbInstituicao;
      treinamento.fkIdSala = formulario.cmbLocal;
      treinamento.fkCodcliCadcli = formulario.txtCliente1;
      treinamento.nomeCliCadCli = formulario.txtCliente2;
      treinamento.descricao = formulario.txtDescricaoServicos;
      treinamento.fkIdInstrutor = formulario.cmbInstrutor;

      treinamento.ordemServico = ordemServicoBody;

      console.log('v2', treinamento);

      treinamento.tipo = formulario.ckPlanejado ? "P" : "R";

      treinamento.participantes = this._gdParticipante.map((participante) => {
        console.log('participante', participante);

        return {
          _explicitType: "web.TreinamentoParticipante",
          id: participante.fkIdParticipante || 0,
          fkIdParticipante: participante.fkIdParticipante || 0,
          presenca: participante.presenca?.value ? "P" : "F",
          pessoaNome: participante.pessoaNome || "",
          pessoaDepartamento: participante.pessoaDepartamento || "",
          fkIdUsuario: participante.fkIdUsuario || 0,
          fkIdVendedor: participante.fkIdVendedor || 0,
          valorParametro: participante.valorParametro || 0,
          nomeAtividade: participante.nomeAtividade || "Curso/Palestra",
          nomefanCadcli: participante.nomefanCadcli || ""
        };
      });

      treinamento.datas = this._gdData.map((data) => {
        return {
          _explicitType: "web.TreinamentoData",
          data: data.data,
          horaInicial: data.horaInicial,
          horaFinal: data.horaFinal,
          duracao: data.duracao
        };
      });

      treinamento.modulos = this._gdModulo.map((modulo) => {
        return {
          _explicitType: "web.TreinamentoModulo",
          fkCodModulo: modulo.fkCodModulo
        };
      });

      console.log('treinamento', treinamento);

      await this._treinamentoService.salvar(treinamento);
      this._notificationService.success("Sucesso", "Treinamento salvo com sucesso!");
      this.limparFormulario();
    } catch (error: any) {
      console.error("Erro ao salvar treinamento:", error);
      this._notificationService.error("Erro", "Algo deu errado: " + error.message);
    }
  }


  limparFormulario() {
    this.carregarFormulario();
    this.setaDadosPorPadrao();

    this.formularioAbas.controls['_cmbParticipante'].reset();
    this.formularioAbas.controls['_cmbModulo'].reset();
    this.formularioAbas.controls['_gdData'].reset();

    this._gdParticipante = [];
    this._gdData = [];
    this._gdModulo = [];
  }

  // mudarEstadoComponentes(apenasVisualizar = true): void {
  //   this.btnSalvarVisible = apenasVisualizar; // Controla a visibilidade do botão salvar
  //   this.btnSalvarIncludeInLayout = !apenasVisualizar; // Controla a inclusão no layout

  //   // Ativa/desativa os campos conforme o estado
  //   this.cmbInstituicaoEnabled = !apenasVisualizar;
  //   this.btnNovaInstituicaoEnabled = !apenasVisualizar;
  //   this.cmbLocalEnabled = !apenasVisualizar;

  //   this.txtClienteCadcliEnabled = !apenasVisualizar;
  //   this.txtClienteFantasiaEnabled = !apenasVisualizar;
  //   this.btnPesquisarClienteEnabled = !apenasVisualizar;

  //   // Configura visibilidade e inclusão no layout para o botão de edição
  //   this.btnEditarIncludeInLayout = apenasVisualizar && this.treinamentoAlterar;
  //   this.btnEditarVisible = apenasVisualizar && this.treinamentoAlterar;
  // }


  async alterarRegistro(id: any){

    // this.mudarEstadoComponentes();
    // this.mudarEstadoComponentesDepoisCliente(false);

    if (id && id !== '0') {
      this.eCopia = false;

      await this._treinamentoService.localizar(Number(id))
        .then((response: any) => {
          const treinamento = response?.data?.body;

          this.carregarRegistro(treinamento);
          console.log('carregarRegistro', treinamento)
        })
        .catch((error: any) => {
          console.error('Erro ao localizar treinamento:', error);
          this._notificationService.error(
            'Erro',
            'Não foi possível localizar o treinamento. Tente novamente.'
          );
        });
    // } else {
    //   this.eCopia = true;
    //   this.carregarRegistro(treinamento);
    }
  }



  carregarRegistro(treinamento: Treinamento): void {
    console.log('CarregarRegistro', treinamento)

    //Verificar por qual motivo o após carregar registro uma vez ocorre erro na listagem de treinamento e ordem de serviço.

    this.open();
    // this.listarAvaliacaoParticipante(treinamento);
    // this.listarAvaliacaoInstrutor(treinamento);

    // Selecionar a instituição no combo box
    this.formulario.controls['cmbInstituicao'].setValue(treinamento.fkIdInstituicao?.toString() || '');

    // // Configurar Ordem de Serviço, se disponível
    if (treinamento.ordemServico) {
      this.formulario.controls['txtOSHTML'].setValue(treinamento.ordemServico.id?.toString() || '');
      console.log('v1', treinamento.ordemServico.id)
    }

    // Selecionar local e definir se é planejado
    this.formulario.controls['cmbLocal'].setValue(treinamento.fkIdSala?.toString() || '');
    this.formulario.controls['ckPlanejado'].setValue(treinamento.tipo === 'P');


    // Configurar cliente
    this.formulario.controls['txtCliente1'].setValue(treinamento.fkCodcliCadcli?.toString() || '');
    this.formulario.controls['txtCliente2'].setValue(treinamento.nomeCliCadCli || '');
    // this.nomeFantasia = treinamento.nomeCliCadCli || '';

    // Selecionar instrutor
    this.formulario.controls['cmbInstrutor'].setValue(treinamento.fkIdInstrutor?.toString() || '');

    // Configurar avaliação do instrutor
    // this.vbAvaliacaoInstrutor = treinamento.idUsuarioInstrutor === this.usuario.id && !this.eCopia;

    // // Atualizar estado de componentes
    // this.mudarEstadoComponentesDepoisCliente(false);

    // // Descrição do treinamento
    this.formulario.controls['txtDescricaoServicos'].setValue(treinamento.descricao || '');

    // // Configurar participantes
    // this._gdParticipante = treinamento.participantes || [];
    // if (this.eCopia) {
    //   this.vbAvaliacaoParticipante = false;
    // } else {
    //   this.vbAvaliacaoParticipante = this._gdParticipante.some(
    //     (participante) => participante.fkIdUsuario === this.usuario.id
    //   );
    // }

    // this.localizarAvaliacaoParticipante();
    // this.removerParticipantesSelecionados();

    // // Configurar datas e módulos
    this._gdData = treinamento.datas || [];
    this._gdParticipante = treinamento.participantes || [];
    this._gdModulo = treinamento.modulos || [];
    // this.removerModulosSelecionados();

    // // Atualizar estado dos componentes novamente
    // this.mudarEstadoComponentes();
    // this.mudarEstadoComponentesDepoisCliente(false);

    // // Definir foco com base no estado
    // if (this.apenasVisualizar) {
    //   this.setFocus();
    // } else {
    //   this.formulario.controls['cmbInstituicao'].focus();
    // }
  }




  async listarParticipante() {
    try {
      const clienteNomeFantasia = this.formulario.controls['txtCliente2'].value;

      const res = await this._pessoasService.listar([]);

      if (res && res.length > 0) {
        const participantesFiltrados = res.filter(
          (participante: any) =>
            participante.nomefanCadcli === clienteNomeFantasia
        );
        console.log('todos participantes', this._cmbParticipante)

        this._cmbParticipante = participantesFiltrados.map(
          (participante: any) => ({
            label: `${participante.nome} - ${participante.nomefanCadcli}`,
            value: participante.id,
          })
        );

        if (this._cmbParticipante.length === 0) {
          this._notificationService.warning(
            'Atenção',
            'Nenhum participante encontrado para o cliente selecionado.'
          );
        }
      } else {
        this._cmbParticipante = [];
        this._notificationService.warning(
          'Atenção',
          'Nenhum participante encontrado.'
        );
      }
    } catch (error: any) {
      this._notificationService.error('Erro', 'Falha ao listar participantes.');
      console.error('Erro ao listar participantes:', error);
    }
  }

  salvarParticipante() {
    const codigoSelecionado =
      this.formularioAbas.controls['_cmbParticipante'].value;

    if (!codigoSelecionado) {
      this._notificationService.warning(
        'Atenção',
        'Por favor, selecione um participante antes de salvar.'
      );
      return;
    }

    const participanteSelecionado = this._cmbParticipante.find(
      (participante) => participante.value === codigoSelecionado
    );

    if (!participanteSelecionado) {
      this._notificationService.error(
        'Erro',
        'Participante selecionado não encontrado na lista.'
      );
      return;
    }

    if (
      this._gdParticipante.some(
        (participante) => participante.fkIdParticipante === participanteSelecionado.value
      )
    ) {
      this._notificationService.warning(
        'Atenção',
        'O participante já foi adicionado.'
      );
      return;
    }

    this._gdParticipante.push({
      fkIdParticipante: participanteSelecionado.value,
      pessoaNome: participanteSelecionado.label.split(' - ')[0],
      pessoaDepartamento:
        participanteSelecionado.label.split(' - ')[1] || 'Sem Departamento',
      presenca: new FormControl(true),
      opcoes: '',
    });

    // this.formularioAbas.controls['_cmbParticipante'].reset();
    console.log('Adicionando participante', this._gdParticipante)

    this._notificationService.success(
      'Sucesso',
      'Participante adicionado com sucesso.'
    );
  }

  removerParticipante(fkIdParticipante: string) {
    const participanteRemovido = this._gdParticipante.find(
      (participante) => participante.fkIdParticipante === fkIdParticipante
    );

    this._gdParticipante = this._gdParticipante.filter(
      (participante) => participante.fkIdParticipante !== fkIdParticipante
    );

    if (this.formularioAbas.controls['_cmbParticipante'].value === fkIdParticipante) {
      this.formularioAbas.controls['_cmbParticipante'].reset();
    }

    if (participanteRemovido) {
      this._notificationService.success(
        'Sucesso',
        'Participante removido com sucesso.'
      );
    }
  }

  async setaDadosPorPadrao() {
    const dataAtualFormatada = await DateField.dateToString(
      this.dataAtual,
      'yyyy-MM-dd'
    );
    this.horaAtual =
      (this.dataAtual.getHours() > 9
        ? this.dataAtual.getHours()
        : '0' + this.dataAtual.getHours()) +
      ':' +
      (this.dataAtual.getMinutes() > 9
        ? this.dataAtual.getMinutes()
        : '0' + this.dataAtual.getMinutes());

    this.formularioAbas.controls['data'].setValue(dataAtualFormatada);
    this.formularioAbas.controls['horaInicial'].setValue(this.horaAtual);
  }

  salvarData() {
    const { data, horaInicial, intervaloInicio, intervaloFim, horaFinal } = this.formularioAbas.value;

    if (!data || !horaInicial || !horaFinal) {
      this._notificationService.warning(
        'Atenção',
        'Preencha os campos obrigatórios (Data, Hora Inicial e Hora Final).'
      );
      return;
    }

    const dataFormatada = data.replace(/-/g, "/");

    const horaInicialFormatada = horaInicial.includes(":") ? `${horaInicial}:00` : `${horaInicial}:00`;
    const horaFinalFormatada = horaFinal.includes(":") ? `${horaFinal}:00` : `${horaFinal}:00`;

    const horaInicioDate = new Date(`1970-01-01T${horaInicialFormatada}`);
    const horaFinalDate = new Date(`1970-01-01T${horaFinalFormatada}`);
    const diferencaMinutos = (horaFinalDate.getTime() - horaInicioDate.getTime()) / (1000 * 60);

    if (diferencaMinutos <= 0) {
      this._notificationService.warning(
        'Atenção',
        'A Hora Final deve ser maior que a Hora Inicial.'
      );
      return;
    }

    const duracao = this.formatarHoraMinutos(diferencaMinutos);

    if (this._gdData.some((d) => d.data === dataFormatada)) {
      this._notificationService.warning(
        'Atenção',
        'Essa data já foi adicionada.'
      );
      return;
    }

    const novaData = {
      data: dataFormatada,
      horaInicial: horaInicialFormatada,
      intervaloInicio: intervaloInicio || '',
      intervaloFim: intervaloFim || '',
      horaFinal: horaFinalFormatada,
      duracao,
    };

    this._gdData.push(novaData);

    this._notificationService.success(
      'Sucesso',
      'Data adicionada com sucesso.'
    );

    console.log('Dados adicionados:', novaData);
    console.log('Array completo de _gdData:', this._gdData);
  }


  private formatarHoraMinutos(minutosTotais: number): string {
    const horas = Math.floor(minutosTotais / 60);
    const minutos = minutosTotais % 60;
    return `${horas.toString().padStart(2, '0')}:${minutos
      .toString()
      .padStart(2, '0')}`;
  }

  removerData(dia: string): void {
    const index = this._gdData.findIndex((d) => d.dia === dia);

    if (index !== -1) {
      this._gdData.splice(index, 1);
      this._notificationService.success(
        'Sucesso',
        'Data removida com sucesso.'
      );
    } else {
      this._notificationService.warning(
        'Atenção',
        'Data não encontrada para remoção.'
      );
    }
  }

  async listarModuloProduto() {
    try {
      const res = await this._moduloService.listar([]);
      console.log('this._moduloService.listar([])', this._moduloService.listar([]));
      if (res && res.data && res.data.body.length > 0) {
        this._cmbModulo = res.data.body.map((modulo: Modatp) => ({
          label: modulo.moduloProduto,
          value: modulo.codigo,
          nomeSistema: modulo.descricao,
        }));

        if (this.formulario) {
          this.formulario.controls['_cmbModulo']?.markAsTouched();
        }
      } else {
        this._notificationService.warning(
          'Atenção',
          'Nenhum módulo de produto encontrado.'
        );
      }
    } catch (error: any) {
      console.error('Erro ao listar módulos:', error);
      this._notificationService.error(
        'Erro',
        'Falha ao listar módulos de produto.'
      );
    }
  }

  salvarModulo() {
    const codigoSelecionado = this.formularioAbas.controls['_cmbModulo'].value;

    if (!codigoSelecionado) {
      this._notificationService.warning(
        'Atenção',
        'Por favor, selecione um módulo antes de salvar.'
      );
      return;
    }

    const moduloSelecionado = this._cmbModulo.find(
      (modulo) => modulo.value === codigoSelecionado
    );

    if (
      this._gdModulo.some((modulo) => modulo.fkCodModulo === moduloSelecionado.value)
    ) {
      this._notificationService.warning(
        'Atenção',
        'O módulo já foi adicionado.'
      );
      return;
    }

    this._gdModulo.push({
      fkCodModulo: moduloSelecionado.value,
      descricao: moduloSelecionado.nomeSistema || 'N/A',
      moduloProduto: moduloSelecionado.label,
    });

    // this.formularioAbas.controls['_cmbModulo'].reset();
    console.log('Listando formulario', this.formulario);
    console.log('Listando formularioAbas', this.formularioAbas);
    console.log('Adicionando modulo', this._gdModulo)

    this._notificationService.success(
      'Sucesso',
      'Módulo adicionado com sucesso.'
    );
  }

  removerModulo(fkCodModulo: string) {
    const moduloRemovido = this._gdModulo.find(
      (modulo) => modulo.fkCodModulo === fkCodModulo
    );
    this._gdModulo = this._gdModulo.filter(
      (modulo) => modulo.fkCodModulo !== fkCodModulo
    );

    if (this.formularioAbas.controls['_cmbModulo'].value === fkCodModulo) {
      this.formularioAbas.controls['_cmbModulo'].reset();
    }

    if (moduloRemovido) {
      this._notificationService.success(
        'Sucesso',
        'Módulo removido com sucesso.'
      );
    }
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
        this._notificationService.warning(
          NotificationConst.TITLE_WARNING,
          'Nenhum instrutor encontrado'
        );
      }
    } catch (error: any) {
      console.error('Erro ao listar instrutores', error);
      this._notificationService.error('Erro', 'Falha ao listar instrutores.');
    }
  }

  async listarInstituicaoTreinamento() {
    try {
      const res = await this._instituicaoService.listar([]);

      if (res && res.length > 0) {
        this.cmbInstituicoes = res.map(
          (instituicao: InstituicaoTreinamento) => ({
            label: instituicao.nome,
            value: instituicao.id,
          })
        );

        if (this.formulario) {
          this.formulario.controls['cmbInstituicao'].markAsTouched();
        }
      } else {
        this._notificationService.warning(
          NotificationConst.TITLE_WARNING,
          'Nenhuma instituição encontrada'
        );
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
            this.formulario.controls['cmbLocal'].setValue(
              localSelecionado.value
            );
          }
        }
      } else {
        this._notificationService.warning(
          NotificationConst.TITLE_WARNING,
          'Nenhum local de treinamento encontrado'
        );
      }
    } catch (error: any) {
      console.error('Erro ao listar locais de treinamento', error);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  listarAvaliacaoInstrutor() { }

  listarAvaliacaoParticipante() { }

  customSearch(term: string, item: Option) {
    return StringUtil.filterNgSelect(term, item);
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {
    if (
      this.visible &&
      this._cardManagerService.getLastCard() === this.cardName
    )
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
