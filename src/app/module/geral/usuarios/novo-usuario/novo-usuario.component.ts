import { NotificationConst } from 'src/app/const/notification-const';
import { EstacaoHandler } from '../../../../handler/estacao-handler';
import { ImpressoraHandler } from './../../../../handler/impressora-handler';
import { Permissao } from './../../../../model/web/permissao';
import { Component } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { EquipeHandler } from 'src/app/handler/equipe-handler';
import { EspecialidadeTecnicoHandler } from 'src/app/handler/especialidade-tecnico-handler';
import { FuncaoHandler } from 'src/app/handler/funcao-handler';
import { TecnicoHandler } from 'src/app/handler/tecnico-handler';
import { UsuarioHandler } from 'src/app/handler/usuario-handler';
import { UsuarioPermissaoHandler } from 'src/app/handler/usuario-permissao-handler';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { Departamento } from 'src/app/model/web/departamento';
import { Equipe } from 'src/app/model/web/equipe';
import { Impressora } from 'src/app/model/web/impressora';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioEquipe } from 'src/app/model/web/usuario-equipe';
import { UsuarioPermissao } from 'src/app/model/web/usuario-permissao';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { AlertService } from 'src/app/service/shared/alert.service';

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
  cmbDepartamento: Departamento = new Departamento();
  cmbFuncao: string = '';
  confirmacaoSenha: string = '';
  urlCurriculo: string = '';
  email: string = '';
  especialidade: string = '';
  ramal: string = '';
  horaInicial: string = '';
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
  _gridEquipe: Equipe[] = [];
  _gdImpressora: Impressora[] = [];
  _cmbTecnico: Option[] = [];
  _cmbVendedorAtivo: Option[] = [];
  _cmbDepartamento: Departamento[] = [];
  _cmbDepartamentoFull: Departamento[] = [];
  _cmbEspecialideTecnico: Option[] = [];
  _cmbFuncao: Option[] = [];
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

  impressoraHandler = new ImpressoraHandler();
  equipeHandler = new EquipeHandler();
  usuarioPermissaoHandler = new UsuarioPermissaoHandler();
  usuarioHandler = new UsuarioHandler();

  constructor(private _notificationService: NotificationService, private _alertService: AlertService) {
    this.listarTodasPermissoes();
    this.carregarNomesDasEquipes();
    this.listarTodasPermissoes();
    this.carregarNomeImpressoras();
    this.carregarDadosDosTecnicos();
    this.carregarDepartamento();
    this.carregarEspecialidadeTecnico();
    this.carregarRamais();
    this.carregarFuncoes();
  }

  open() {
    this.visible = true;
    // this.listarTodasPermissoes();
    // this.carregarNomesDasEquipes();
    // this.listarTodasPermissoes();
    // this.carregarNomeImpressoras();
    // this.carregarDadosDosTecnicos();
    // this.carregarDepartamento();
    // this.carregarEspecialidadeTecnico();
    // this.carregarRamais();
    // this.carregarFuncoes(); 
  }

  closed() {
    this.visible = false;
    this.limpaArrays();
  }

  updateTabsCadastroUsuarios(tabValue: string) {
    this.cadastroUsuariosTab = tabValue;
  }

  updateTabsPermissoes(tabValue: string) {
    this.permissoesTabs = tabValue;
  }

  private async carregarPermissoesGerais(usuario: Usuario, aba: string) {
    const filtro = new Array(
      new Filtro(FiltroConst.USUARIO_PERMISSAO_FK_ID_USUARIO, usuario.id.toString()),
      new Filtro(FiltroConst.USUARIO_PERMISSAO_ABA, aba)
    );
    const rotina = await this.usuarioPermissaoHandler.listarRotinas(filtro);
    return rotina;
  }

  private async listarTodasPermissoes() {
    this.permissaoGeral = await this.carregarPermissoesGerais(new Usuario(), Permissao.GERAL);
    this.permissaoOrdemServico = await this.carregarPermissoesGerais(new Usuario(), Permissao.ORDEM_DE_SERVICO);
    this.permissaoGeracaoSenha = await this.carregarPermissoesGerais(new Usuario(), Permissao.GERACAO_DE_SENHA);
    this.permissaoComercial = await this.carregarPermissoesGerais(new Usuario(), Permissao.COMERCIAL);
    this.permissaoSuporte = await this.carregarPermissoesGerais(new Usuario(), Permissao.SUPORTE);
    this.permissaoDesenvolvimento = await this.carregarPermissoesGerais(new Usuario(), Permissao.DESENVOLVIMENTO);
    this.permissaoQualidade = await this.carregarPermissoesGerais(new Usuario(), Permissao.QUALIDADE);
    this.permissaoSistema = await this.carregarPermissoesGerais(new Usuario(), Permissao.SISTEMA);
  }

  private async carregarNomesDasEquipes() {
    this._gridEquipe = await this.equipeHandler.listarTodasEquipes();
  }

  private async carregarNomeImpressoras() {
    this._gdImpressora = await this.impressoraHandler.listarTodasEquipes();
  }

  private async carregarDadosDosTecnicos() {
    const tecnicoHandler = new TecnicoHandler();
    const filtro = new Array(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, "null"));

    this._cmbTecnico = await tecnicoHandler.listarTecnicos([]);
    this._cmbVendedorAtivo = await tecnicoHandler.listarTecnicosAtivo2(filtro);
  }

  private async carregarEspecialidadeTecnico() {
    const especialidadeTecnico = new EspecialidadeTecnicoHandler();
    this._cmbEspecialideTecnico = await especialidadeTecnico.listar([]);
  }

  private async carregarDepartamento() {
    const departamentoHandler = new DepartamentoHandler();
    this._cmbDepartamento = await departamentoHandler.listarDepartamentos2();
  }

  private async carregarFuncoes() {
    const funcaoHandler = new FuncaoHandler();
    this._cmbFuncao = await funcaoHandler.listarFuncoes([]);
  }

  private async carregarRamais() {
    const ramaisHandler = new EstacaoHandler();
    const filtro = new Array(new Filtro(FiltroConst.ESTACAO_ESTACAO_IS, "null"));
    this._cmbRamais = await ramaisHandler.listarRamais(filtro);
    if (this._cmbRamais) {
      this._cmbRamais.push(
        {
          id: 0,
          ramal: "Estação"
        }
      )
    }
  }

  public async importarPermissoes(id: string) {
    this.limpaArrays();

    const res = await this.usuarioHandler.localizarUsuario(Number(id));

    res.permissoes.forEach((obj: UsuarioPermissao) => {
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

  private limpaArrays() {

    this.permissaoGeral = [];
    this.permissaoOrdemServico = [];
    this.permissaoGeracaoSenha = [];
    this.permissaoComercial = [];
    this.permissaoSuporte = [];
    this.permissaoDesenvolvimento = [];
    this.permissaoQualidade = [];
    this.permissaoSistema = [];
  }

  atualizaSelectPermissoesImportadas(id: string) {
    const usuario = this._cmbVendedorAtivo.find((obj: any) => obj.value == id);
    this.cmbTecnicoImportado = usuario?.value ? usuario?.value : "";
  }

  adicionarEquipe(equipe: Equipe) {
    const obj = this.equipesSelecionadas.findIndex(e => e.id === equipe.id);

    if (obj === -1) {
      this.equipesSelecionadas.push(equipe);
    } else {
      this.equipesSelecionadas.splice(obj, 1);
    }
    this.equipesSelecionadas = [... this.equipesSelecionadas];

    equipe.selectedConsideraIndicadores = !equipe.selectedConsideraIndicadores;
    equipe.selected = !equipe.selected;
  }


  removeIndicadores(equipe: Equipe) {
    equipe.selectedConsideraIndicadores = !equipe.selectedConsideraIndicadores;
  }

  selectedImpressora(impressora: Impressora) {
    impressora.selected = !impressora.selected;

    const obj = this.impressorasSelecionadas.findIndex(obj => obj.id == impressora.id);

    if (obj === -1) {
      this.impressorasSelecionadas.push(impressora);
    } else {
      this.impressorasSelecionadas.splice(obj, 1);
    }

    this.impressorasSelecionadas = [... this.impressorasSelecionadas]
  }

  geraUsuario() {
    const usuario = new Usuario();

    if (this.impressorasSelecionadas.length === 0) {
      this._alertService.message(NotificationConst.TITLE_ATENCAO, "Selecione ao menos uma impressora");
      return;
    }

    usuario.id = Number(this.codigo);
    usuario.impressoras = this.impressorasSelecionadas;
    usuario.nome = this.nome;
    usuario.login = this.login;
    usuario.nomeUsuarioTrello = this.usuarioTrello;
    usuario.senha = this.senha;
    usuario.email = this.email;
    usuario.urlCurriculo = this.urlCurriculo;
    usuario.fkIdRamal = this.ramal ? Number(this.ramal) : 0;

    usuario.tempoMinimoAgendamento = FunctionsUtil.horaStringToNumber( this.horaInicial);
    usuario.permissoes = new Array();
    
    this.permissaoGeral.forEach(permissao => {
      usuario.permissoes.push(permissao);
    });
    
    this.permissaoOrdemServico.forEach(permissao => {
      usuario.permissoes.push(permissao);
    });
    
    this.permissaoComercial.forEach(permissao => {
      usuario.permissoes.push(permissao);
    });

    this.permissaoGeracaoSenha.forEach(permissao => {
      usuario.permissoes.push(permissao)
    });

    this.permissaoComercial.forEach(permissao => {
      usuario.permissoes.push(permissao);
    });

    this.permissaoSuporte.forEach(permissao => {
      usuario.permissoes.push(permissao);
    });

    this.permissaoDesenvolvimento.forEach(permissao => {
      usuario.permissoes.push(permissao);
    });

    this.permissaoQualidade.forEach(permissao => {
      usuario.permissoes.push(permissao);
    });

    this.permissaoSistema.forEach(permissao => {
      usuario.permissoes.push(permissao);
    });
  
    let departamento = this._cmbDepartamento.find(dep => dep.id == Number(this.cmbDepartamento)) || new Departamento()
    usuario.departamento = departamento;
    usuario.fkIdEspecialidadeTecnico = Number(this.especialidade);
    usuario.fkIdVendedor = Number(this.cmbTecnico);
    usuario.fkIdWebFuncao = this.cmbFuncao ? Number(this.cmbFuncao) : 0;
    usuario.fkIdImpressoraPadrao = this.impressoraPadrao ? Number(this.impressoraPadrao) : 0;
    usuario.fkIdEquipePadrao = this.equipePadrao ? Number(this.equipePadrao) : 0;
    usuario.bloqueado = this.checkAtivo;
    usuario.consideraMonitorAgendamento = this.checkConsideraMonitorAgendamento;
    usuario.consideraMonitorOperacoes = this.checkConsideraMonitorOperacoes;
    usuario.consideraLoginZeus = this.checkConsideraLoginZeus;

    const equipeSelecionada = new Array();
    for (const equipes of this.equipesSelecionadas) { 
      let usuarioEquipe = new UsuarioEquipe();

      usuarioEquipe.fkIdWebUsuario = usuario.id;
      usuarioEquipe.equipe = equipes;
      usuarioEquipe.consideraIndicadores = equipes.selectedConsideraIndicadores;
      
      equipeSelecionada.push(usuarioEquipe);  
    }
    usuario.equipes = equipeSelecionada ?? null;
    this.salvarUsuario(usuario);
  }

  validarCheck(event: any, n: number) {
    switch(n) {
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

  async salvarUsuario(usuario: Usuario) {
    if (usuario.bloqueado == 'N' && this.checkAtivo == 'N') {
      const res = await this.usuarioHandler.salvarUsuario(usuario);
      if (res) {
        this.closed();
      }
    }
  }
}
