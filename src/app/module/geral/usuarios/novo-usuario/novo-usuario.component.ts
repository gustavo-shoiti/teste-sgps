import { HoraUltils } from 'src/app/util/hora-utils';
import { NotificationConst } from 'src/app/const/notification-const';
import { EstacaoHandler } from '../../../../handler/estacao-handler';
import { Permissao } from './../../../../model/web/permissao';
import { Component, HostListener } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Departamento } from 'src/app/model/web/departamento';
import { Equipe } from 'src/app/model/web/equipe';
import { Impressora } from 'src/app/model/web/impressora';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioEquipe } from 'src/app/model/web/usuario-equipe';
import { UsuarioPermissao } from 'src/app/model/web/usuario-permissao';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ImpressoraService } from 'src/app/service/web/impressora.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { UsuarioPermissaoService } from 'src/app/service/web/usuario-permissao.service';
import { AlertConst } from 'src/app/const/alert-const';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { find } from 'rxjs';
import { TabVenService } from 'src/app/service/sgps/tabven.service';
import { Tabven } from 'src/app/model/web/tabven';
import { EspecialidadeTecnicoService } from 'src/app/service/web/especialidade-tecnico.service';
import { EspecialidadeTecnico } from 'src/app/model/web/especialidade-tecnico';
import { DepartamentoService } from 'src/app/service/web/departamento.service';
import { EstacaoService } from 'src/app/service/web/estacao.service';
import { FuncaoService } from 'src/app/service/web/funcao.service';
import { Funcao } from 'src/app/model/web/funcao';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { PermissionUtil } from 'src/app/util/permission-util';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-novo-usuario',
  templateUrl: './novo-usuario.component.html',
  styleUrls: ['./novo-usuario.component.scss']
})
export class NovoUsuarioComponent {

  visible = false;
  cadastroUsuariosTab = 'usuario';
  permissoesTabs = 'geral';

  codigo: number = 0;
  nome: string = '';
  login: string = '';
  usuarioTrello: string = '';
  senha: string = '';
  cmbTecnico: string = '';
  cmbDepartamento: string = '';
  cmbFuncao: string = '';
  confirmacaoSenha: string = '';
  urlCurriculo: string = '';
  email: string = '';
  especialidade: string = '';
  ramal: string = '';
  tempoMinimoAgendamento: string = '';
  checkAtivo: string = 'N';
  checkConsideraMonitorAgendamento: string = 'N';
  checkConsideraLoginZeus: string = 'S';
  checkConsideraMonitorOperacoes: string = 'S';

  permissaoGeral: UsuarioPermissao[] = [];
  permissaoOrdemServico: UsuarioPermissao[] = [];
  permissaoGeracaoSenha: UsuarioPermissao[] = [];
  permissaoComercial: UsuarioPermissao[] = [];
  permissaoSuporte: UsuarioPermissao[] = [];
  permissaoDesenvolvimento: UsuarioPermissao[] = [];
  permissaoQualidade: UsuarioPermissao[] = [];
  permissaoSistema: UsuarioPermissao[] = [];
  _gridEquipe: Equipe[] | null = [];
  _gdImpressora: Impressora[] | null = null;
  _cmbTecnico: Tabven[] | null = [];
  _cmbVendedorAtivo: Tabven[] | null = [];
  _cmbDepartamento: Departamento[] | null = [];
  _cmbDepartamentoFull: Departamento[] = [];
  _cmbEspecialideTecnico: EspecialidadeTecnico[] | null = [];
  _cmbFuncao: Funcao[] | null = [];
  _cmbRamais: any[] = [];
  permissoesSelecionadas = [];
  marcarTodosPermissaoGeral = false;
  marcarTodosPermissaoOrdemServico = false;
  marcarTodosPermissaoGeracaoSenha = false;
  marcarTodosPermissaoComercial = false;
  marcarTodosPermissaoSuporte = false;
  marcarTodosPermissaoDesenvolvimento = false;
  marcarTodosPermissaoQualidade = false;
  marcarTodosPermissaoSistema = false;
  cmbTecnicoImportado = "";
  equipesSelecionadas: Equipe[] = [];
  checkEquipe: boolean = false;
  impressorasSelecionadas: Impressora[] = [];
  impressoraPadrao: string = '';
  equipePadrao: string = '';
  setCheck: boolean = false;
  naoVisualizarSenha: boolean = false;
  editar: boolean = false;
  usuario: Usuario = new Usuario();
  callback!: Function;
  visualizar: boolean = false;
  getUsuarioStorageService: Usuario = new Usuario();
  cardName: string = 'novo-usuario';

  constructor(
    private _alertService: AlertService,
    private _impressoraService: ImpressoraService,
    private _equipeService: EquipeService,
    private _usuarioPermissaoService: UsuarioPermissaoService,
    private _usuarioService: UsuarioService,
    private _tabvenService: TabVenService,
    private _notificationService: NotificationService,
    private _especialidadeTecnicoService: EspecialidadeTecnicoService,
    private _departamentoService: DepartamentoService,
    private _estacaoService: EstacaoService,
    private _funcaoService: FuncaoService,
    private _usuarioStorageService: UsuarioStorageService,
    private _cardManagerService: CardmanagerService
  ) {}

  public async open() {
    if (!this.usuario.id) {
      await this.listarTodasPermissoes(); //Carrega a todas as permissões vazias
    }
    this.getUsuarioStorageService = this._usuarioStorageService.get();
    await this.carregarFuncoes();
    await this.carregarRamais();
    await this.carregarNomeDasImpressoras();
    await this.carregarNomesDasEquipes();
    await this.carregarDadosDosTecnicos();
    await this.carregarDepartamento();
    await this.carregarEspecialidadeTecnico();
    await this.carregarNomeDasImpressoras();
    this.visible = true;
  }

  public async closed() {
    const confirmacao = await this.closedAlert();
    if (confirmacao) {
      this.visible = false;
      this.limparSelecionados();
      this.limparCampos();
      this.updateTabsPermissoes('geral');
      this.updateTabsCadastroUsuarios('usuario');
    }
  }

  public async salvarUsuario() {

    this.criaUsuario();

    if (this.usuario.bloqueado == 'S') {
      const res = await this._usuarioService.tecnicoTemOSEmAberto(this.usuario);

      if (res.data.body == 'S') {
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não é permitido inativar o usuário, pois tem ordens de serviço em seu nome!");
        return;
      }

    } else {
      await this.salvarUsuarioAtivo();
    }
  }

  private async salvarUsuarioAtivo() {

    if (this.senha === this.confirmacaoSenha) {

      await this._usuarioService.salvarUsuario(this.usuario);

      this.visible = false;
      this.naoVisualizarSenha = true;
      this.limparSelecionados();
      this.limparCampos();
      this.updateTabsPermissoes('geral');
      this.updateTabsCadastroUsuarios('usuario');

    } else {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Confirmação de Senha Incorreto!");
      this.confirmacaoSenha = "";
      return;
    }
    this.callback(true);
  }


  public async alterarRegistro(idUsuario: number, callback: Function, visualizar = false) {

    this.callback = callback;
    this.editar = true;

    if (visualizar) {
      this.visualizar = true;
      this.editar = false;
    }
    this.naoVisualizarSenha = true;
    this.usuario = await this._usuarioService.localizarUsuario(idUsuario) || new Usuario();

    if (!this.usuario) {
      this._notificationService.error(NotificationConst.TITLE_WARNING, "Não foi possível carregar as informações do usuário");
      this.visible = false;
      this.limparCampos();
      return;
    }

    this.senha = this.usuario.senha;
    this.confirmacaoSenha = this.usuario.senha;
    this.codigo = this.usuario.id;
    this.login = this.usuario.login;
    this.nome = this.usuario.nome;
    this.email = this.usuario.email;
    this.urlCurriculo = this.usuario.urlCurriculo;
    this.ramal = this.usuario?.fkIdRamal?.toString() ?? "";
    this.tempoMinimoAgendamento = HoraUltils.converterMinutosParaHoras(this.usuario?.tempoMinimoAgendamento?.toString() ?? "");
    this.cmbDepartamento = this.usuario?.departamento?.id?.toString() ?? "";
    this.especialidade = this.usuario?.fkIdEspecialidadeTecnico?.toString() ?? "";
    this.cmbFuncao = this.usuario.fkIdWebFuncao?.toString() ?? "";
    this.cmbTecnico = this.usuario?.fkIdVendedor?.toString() ?? "";
    this.checkAtivo = this.usuario.bloqueado;
    this.checkConsideraMonitorAgendamento = this.usuario.consideraMonitorAgendamento;
    this.checkConsideraMonitorOperacoes = this.usuario.consideraMonitorOperacoes;
    this.checkConsideraLoginZeus = this.usuario.consideraLoginZeus;
    this.usuarioTrello = this.usuario.nomeUsuarioTrello;

    this.listarTodasPermissoes(this.usuario);
    this.impressoraPadrao = this.usuario?.fkIdImpressoraPadrao?.toString() ?? "";
    this.equipePadrao = this.usuario?.fkIdEquipePadrao?.toString() ?? "";

    if (this.usuario?.impressoras) {
      this._gdImpressora?.forEach(imp => {
        this.usuario.impressoras.forEach(obj => {
          if (imp.id === obj.id) {
            imp.selected = true;
            this.impressorasSelecionadas.push(imp);
          }
        });
      });

      if (this.usuario?.equipes) {
        this._gridEquipe?.forEach(equipe => {
          this.usuario.equipes.forEach(obj => {
            if (equipe.id === obj.equipe.id) {
              equipe.selected = true;
              equipe.selectedConsideraIndicadores = obj.consideraIndicadores;
              this.equipesSelecionadas.push(equipe);
            }
          });
        });
      }
    }
  }

  public alterarVisualizar(id: number) {
    const permissaoAlterarOutros = PermissionUtil.hasPermission(this.getUsuarioStorageService.permissoes, 'Usuario', 'alterarOutros');
    const permissaoAlterar = PermissionUtil.hasPermission(this.getUsuarioStorageService.permissoes, 'Usuario', 'alterar');

    if (!permissaoAlterar && this.getUsuarioStorageService.id == id) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Você não possui permissão para alterar o seu usuário");
      return;
    }

    if (!permissaoAlterarOutros && this.getUsuarioStorageService.id != id) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Você não possui permissão para alterar outros usuário");
      return;
    }
    this.visualizar = false;
  }

  public updateTabsCadastroUsuarios(tabValue: string) {
    this.cadastroUsuariosTab = tabValue;
  }

  public updateTabsPermissoes(tabValue: string) {
    this.permissoesTabs = tabValue;
  }

  private async carregarPermissoesGerais(usuario: Usuario, aba: string) {
    const filtro = new Array(
      new Filtro(FiltroConst.USUARIO_PERMISSAO_FK_ID_USUARIO, usuario.id.toString()),
      new Filtro(FiltroConst.USUARIO_PERMISSAO_ABA, aba)
    );

    const rotina = await this._usuarioPermissaoService.listarPermissoes(filtro) || [];
    return rotina;
  }

  private async listarTodasPermissoes(usuario: Usuario = new Usuario) {

    this.permissaoGeral = await this.carregarPermissoesGerais(usuario, Permissao.GERAL);
    this.permissaoOrdemServico = await this.carregarPermissoesGerais(usuario, Permissao.ORDEM_DE_SERVICO);
    this.permissaoGeracaoSenha = await this.carregarPermissoesGerais(usuario, Permissao.GERACAO_DE_SENHA);
    this.permissaoComercial = await this.carregarPermissoesGerais(usuario, Permissao.COMERCIAL);
    this.permissaoSuporte = await this.carregarPermissoesGerais(usuario, Permissao.SUPORTE);
    this.permissaoDesenvolvimento = await this.carregarPermissoesGerais(usuario, Permissao.DESENVOLVIMENTO);
    this.permissaoQualidade = await this.carregarPermissoesGerais(usuario, Permissao.QUALIDADE);
    this.permissaoSistema = await this.carregarPermissoesGerais(usuario, Permissao.SISTEMA);
  }

  private async carregarNomesDasEquipes() {
    this._gridEquipe = await this._equipeService.listarTodasEquipes();
  }

  private async carregarNomeDasImpressoras() {
    this._gdImpressora = await this._impressoraService.listarImpressoras();
  }

  private async carregarDadosDosTecnicos() {
    const filtro = new Array(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, "null"));

    this._cmbTecnico = await this._tabvenService.listarTecnicos([]);
    this._cmbVendedorAtivo = await this._tabvenService.listarTecnicosAtivo(filtro);
  }

  private async carregarEspecialidadeTecnico() {
    this._cmbEspecialideTecnico = await this._especialidadeTecnicoService.listarEspecialidade([]);
  }

  private async carregarDepartamento() {
    this._cmbDepartamento = await this._departamentoService.listarDepartamento();
  }

  private async carregarFuncoes() {
    this._cmbFuncao = await this._funcaoService.listarFuncao([]);
  }

  private async carregarRamais() {
    const filtro = new Array(new Filtro(FiltroConst.ESTACAO_ESTACAO_IS, "null"));
    this._cmbRamais = await this._estacaoService.listarEstacao(filtro);
    this._cmbRamais.unshift(
      {
        id: 0,
        ramal: "Estação"
      }
    )
  }

  public async importarPermissoes(id: string) {
    this.limparPermissoes();
    const res = await this._usuarioService.localizarUsuario(Number(id));

    res?.permissoes.forEach((obj: UsuarioPermissao) => {
      switch (obj.permissao.aba) {
        case Permissao.GERAL:
          this.permissaoGeral.push(obj);
          break;
        case Permissao.ORDEM_DE_SERVICO:
          this.permissaoOrdemServico.push(obj);
          break;
        case Permissao.GERACAO_DE_SENHA:
          this.permissaoGeracaoSenha.push(obj);
          break;
        case Permissao.COMERCIAL:
          this.permissaoComercial.push(obj);
          break;
        case Permissao.SUPORTE:
          this.permissaoSuporte.push(obj);
          break;
        case Permissao.DESENVOLVIMENTO:
          this.permissaoDesenvolvimento.push(obj);
          break;
        case Permissao.QUALIDADE:
          this.permissaoQualidade.push(obj);
          break;
        case Permissao.SISTEMA:
          this.permissaoSistema.push(obj);
          break;
        default:
          break;
      }
    });
  }

  atualizaSelectPermissoesImportadas(id: string) {
    const usuario = this._cmbVendedorAtivo?.find((obj: Tabven) => obj.codigo.toString() === id);
    this.cmbTecnicoImportado = usuario?.codigo?.toString() ?? "";
  }

  adicionarEquipe(equipe: Equipe) {
    const obj = this.equipesSelecionadas.findIndex(e => e.id === equipe.id);

    if (obj === -1) {
      this.equipesSelecionadas.push(equipe);
    } else {
      this.equipePadrao = this.equipesSelecionadas[obj].id === Number(this.equipePadrao) ? '' : this.equipePadrao;
      this.equipesSelecionadas.splice(obj, 1);
    }
    this.equipesSelecionadas = [... this.equipesSelecionadas];

    equipe.selectedConsideraIndicadores = !equipe.selectedConsideraIndicadores;
    equipe.selected = !equipe.selected;
  }


  public removeIndicadores(equipe: Equipe) {
    equipe.selectedConsideraIndicadores = !equipe.selectedConsideraIndicadores;
  }

  public selectedImpressora(impressora: Impressora) {
    const index = this.impressorasSelecionadas.findIndex(obj => obj.id == impressora.id);

    if (index === -1) {
      this.impressorasSelecionadas.push(impressora);
    } else {
      this.impressoraPadrao = this.impressorasSelecionadas[index].id.toString() === this.impressoraPadrao ? '' : this.impressoraPadrao;
      this.impressorasSelecionadas.splice(index, 1);
    }

    this.impressorasSelecionadas = [... this.impressorasSelecionadas]
  }

  private limparSelecionados() {
    this.impressorasSelecionadas.forEach(impressora => {
      impressora.selected = false;
    });

    this.equipesSelecionadas.forEach(equipe => {
      equipe.selected = false;
      equipe.selectedConsideraIndicadores = false;
    });
  }

  private criaUsuario() {

    if (this.impressorasSelecionadas.length === 0) {
      this._notificationService.error(NotificationConst.TITLE_ATENCAO, "Selecione ao menos uma impressora");
      throw new Error("Nenhuma impressora selecionada");
    }

    this.usuario.impressoras = this.impressorasSelecionadas;
    this.usuario.id = Number(this.codigo);
    this.usuario.nome = this.nome;
    this.usuario.login = this.login;
    this.usuario.nomeUsuarioTrello = this.usuarioTrello;
    this.usuario.senha = this.senha;
    this.usuario.email = this.email;
    this.usuario.urlCurriculo = this.urlCurriculo;
    this.usuario.fkIdRamal =  Number(this.ramal) ?? 0;
    this.usuario.tempoMinimoAgendamento = FunctionsUtil.horaStringToNumber(this.tempoMinimoAgendamento);

    const todasPermissoes = [
      ...this.permissaoGeral,
      ...this.permissaoOrdemServico,
      ...this.permissaoComercial,
      ...this.permissaoGeracaoSenha,
      ...this.permissaoSuporte,
      ...this.permissaoDesenvolvimento,
      ...this.permissaoQualidade,
      ...this.permissaoSistema
    ];

    this.usuario.permissoes = todasPermissoes;
    const departamento = this._cmbDepartamento?.find(dep => dep.id == Number(this.cmbDepartamento)) || new Departamento();
    this.usuario.departamento = departamento;
    this.usuario.fkIdEspecialidadeTecnico = Number(this.especialidade);
    this.usuario.fkIdVendedor = Number(this.cmbTecnico);
    this.usuario.fkIdWebFuncao = this.cmbFuncao ? Number(this.cmbFuncao) : 0;
    this.usuario.fkIdImpressoraPadrao = this.impressoraPadrao ? Number(this.impressoraPadrao) : 0;
    this.usuario.fkIdEquipePadrao = this.equipePadrao ? Number(this.equipePadrao) : 0;
    this.usuario.bloqueado = this.checkAtivo;
    this.usuario.consideraMonitorAgendamento = this.checkConsideraMonitorAgendamento;
    this.usuario.consideraMonitorOperacoes = this.checkConsideraMonitorOperacoes;
    this.usuario.consideraLoginZeus = this.checkConsideraLoginZeus;

    const equipeSelecionada = new Array();
    for (const equipes of this.equipesSelecionadas) {
      let usuarioEquipe = new UsuarioEquipe();

      usuarioEquipe.fkIdWebUsuario = this.usuario.id;
      usuarioEquipe.equipe = equipes;
      usuarioEquipe.consideraIndicadores = equipes.selectedConsideraIndicadores;

      equipeSelecionada.push(usuarioEquipe);
    }
    this.usuario.equipes = equipeSelecionada ?? null;
  }

  validarCheck(event: any, n: number) {
    switch (n) {
      case 1:
        this.checkAtivo = event.target.checked ? 'N' : 'S';
        break
      case 2:
        this.checkConsideraMonitorAgendamento = event.target.checked ? 'N' : 'S';
        break;
      case 3:
        this.checkConsideraMonitorOperacoes = event.target.checked ? 'N' : 'S';
        break;
      case 4:
        this.checkConsideraLoginZeus = event.target.checked ? 'N' : 'S';
        break;
    }
  }

  private closedAlert() {
    const messagem = "Algumas informações foram alteradas e serão perdidas. Deseja mesmo sair sem salvar?";
    return new Promise<boolean>((resolve, reject) => {
      this._alertService.questionYesNo(AlertConst.TITLE_ATENCAO, messagem, () => {
        resolve(true); // Resolve como true se o usuário confirmar
      }, () => {
        resolve(false); // Rejeita como false se o usuário cancelar
      });
    });
  }

  private limparCampos() {

    const camposPadrao = {
      permissaoGeral: [],
      permissaoOrdemServico: [],
      permissaoGeracaoSenha: [],
      permissaoComercial: [],
      permissaoSuporte: [],
      permissaoDesenvolvimento: [],
      permissaoQualidade: [],
      permissaoSistema: [],
      equipesSelecionadas: [],
      impressorasSelecionadas: [],
      usuario: new Usuario(),
      codigo: 0,
      nome: '',
      login: '',
      usuarioTrello: '',
      senha: '',
      cmbTecnico: '',
      cmbFuncao: '',
      confirmacaoSenha: '',
      urlCurriculo: '',
      email: '',
      especialidade: '',
      ramal: '',
      tempoMinimoAgendamento: '',
      checkAtivo: 'N',
      checkConsideraMonitorAgendamento: 'N',
      checkConsideraLoginZeus: 'S',
      checkConsideraMonitorOperacoes: 'S',
      equipePadrao: '',
      impressoraPadrao: '',
      cmbDepartamento: new Departamento(),
      visualizar: false,
    };
    Object.assign(this, camposPadrao);
  }

  private limparPermissoes() {
    this.permissaoGeral = [];
    this.permissaoOrdemServico = [];
    this.permissaoGeracaoSenha = [];
    this.permissaoComercial = [];
    this.permissaoSuporte = [];
    this.permissaoDesenvolvimento = [];
    this.permissaoQualidade = [];
    this.permissaoSistema = [];
    this.equipesSelecionadas = [];
    this.impressorasSelecionadas = [];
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
    this.visible = false;  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
