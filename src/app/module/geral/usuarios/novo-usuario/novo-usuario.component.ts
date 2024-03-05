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
import { UsuarioPermissaoHandler } from 'src/app/handler/usuario-permissao-handler';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { Equipe } from 'src/app/model/web/equipe';
import { Estacao } from 'src/app/model/web/estacao';
import { Impressora } from 'src/app/model/web/impressora';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioPermissao } from 'src/app/model/web/usuario-permissao';

@Component({
  selector: 'app-novo-usuario',
  templateUrl: './novo-usuario.component.html',
  styleUrls: ['./novo-usuario.component.scss']
})
export class NovoUsuarioComponent {

  visible = true;
  cadastroUsuariosTab = 'usuario';
  permissoesTabs = 'geral';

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
  _cmbTecnicoAtivo: Option[] = [];
  _cmbDepartamento: Option[] = [];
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

  impressoraHandler = new ImpressoraHandler();
  equipeHandler = new EquipeHandler();
  usuarioPermissaoHandler = new UsuarioPermissaoHandler();

  constructor() {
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
    this.listarTodasPermissoes();
  }

  closed() {
    this.visible = false;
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
    this.permissaoDesenvolvimento = await this.carregarPermissoesGerais( new Usuario(), Permissao.DESENVOLVIMENTO);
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
    this._cmbTecnicoAtivo = await tecnicoHandler.listarTecnicosAtivo(filtro);
  }

  private async carregarEspecialidadeTecnico() {
    const especialidadeTecnico = new EspecialidadeTecnicoHandler();
    this._cmbEspecialideTecnico = await especialidadeTecnico.listar([]);
  }

  private async carregarDepartamento() {
    const departamentoHandler = new DepartamentoHandler();
    this._cmbDepartamento = await departamentoHandler.listarDepartamentos('nome', 'id');
  }

  private async carregarFuncoes() {
    const funcaoHandler = new FuncaoHandler();
    this._cmbFuncao = await funcaoHandler.listarFuncoes([]);
  }

  private async carregarRamais() {
    const ramaisHandler = new EstacaoHandler();
    const filtro = new Array(new Filtro(FiltroConst.ESTACAO_ESTACAO_IS, "null"))
    this._cmbRamais = await ramaisHandler.listarRamais(filtro);
    new Estacao()
    if (this._cmbRamais) {
      this._cmbRamais.push(
        {
          id: 0,
          ramal: "Estação"
        }
      )
    }
  }

  public permissaoSelecionada(permissao: Permissao) {
    console.log(permissao);
  }
}
