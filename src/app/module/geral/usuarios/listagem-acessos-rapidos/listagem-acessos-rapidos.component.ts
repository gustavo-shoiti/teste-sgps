import { Permissao } from 'src/app/model/web/permissao';
import { Component, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { PermissaoConst } from 'src/app/const/permissao-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioAcessoRapido } from 'src/app/model/web/usuario-acesso-rapido';
import { UsuarioAcessoRapidoService } from 'src/app/service/web/usuario-acesso-rapido.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';

@Component({
  selector: 'app-listagem-acessos-rapidos',
  templateUrl: './listagem-acessos-rapidos.component.html',
  styleUrls: ['./listagem-acessos-rapidos.component.scss']
})
export class ListagemAcessosRapidosComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  permissaoGeral: UsuarioAcessoRapido[] | null = null;
  permissaoOrdemServico: UsuarioAcessoRapido[] | null = null;
  permissaoGeracaoSenha: UsuarioAcessoRapido[] | null = null;
  permissaoComercial: UsuarioAcessoRapido[] | null = null;
  permissaoSuporte: UsuarioAcessoRapido[] | null = null;
  permissaoDesenvolvimento: UsuarioAcessoRapido[] | null = null;
  permissaoQualidade: UsuarioAcessoRapido[] | null = null;
  permissaoSistema: UsuarioAcessoRapido[] | null = null;
  permissaoData: UsuarioAcessoRapido[] | null = null;
  arrayPai: any[] = [];
  permissoesTabs: string = 'geral';

  constructor(
    private _usuarioAcessoRapidoService: UsuarioAcessoRapidoService,
    private _usuarioStorageService: UsuarioStorageService
  ) {
  }

  public open() {
    this.preencherPermissoes();
    this.modal.show();
  }

  public closed() {
    this.limparCampos();
    this.modal.hide();
  }

  private async listarRotinas(usuario: Usuario, aba: string) {

    const filtro = new Array(
      new Filtro(FiltroConst.USUARIO_ACESSO_RAPIDO_ID_USUARIO, usuario.id.toString()),
      new Filtro(FiltroConst.USUARIO_ACESSO_RAPIDO_ABA, aba)
    )

    const res = await this._usuarioAcessoRapidoService.listar(filtro) || [];
    return res;
  }

  private async preencherPermissoes() {
    const usuario = this._usuarioStorageService.get();

    this.permissaoGeral = await this.listarRotinas(usuario, PermissaoConst.GERAL);
    this.permissaoOrdemServico = await this.listarRotinas(usuario, PermissaoConst.ORDEM_DE_SERVICO);
    this.permissaoGeracaoSenha = await this.listarRotinas(usuario, PermissaoConst.GERACAO_DE_SENHA);
    this.permissaoComercial = await this.listarRotinas(usuario, PermissaoConst.COMERCIAL);
    this.permissaoDesenvolvimento = await this.listarRotinas(usuario, PermissaoConst.SUPORTE);
    this.permissaoSuporte = await this.listarRotinas(usuario, PermissaoConst.DESENVOLVIMENTO);
    this.permissaoQualidade = await this.listarRotinas(usuario, PermissaoConst.QUALIDADE);
    this.permissaoSistema = await this.listarRotinas(usuario, PermissaoConst.SISTEMA);

    this.permissaoData = this.permissaoGeral;


    this.arrayPai.push(this.permissaoGeral, this.permissaoOrdemServico, this.permissaoGeracaoSenha, this.permissaoComercial,
      this.permissaoDesenvolvimento, this.permissaoSuporte, this.permissaoQualidade, this.permissaoSistema)
  }

  alternarAba(tabValue: string) {

    switch (tabValue) {

      case 'geral':
        this.permissaoData = this.permissaoGeral;
        break;
      case 'ordemServico':
        this.permissaoData = this.permissaoOrdemServico;
        break;
      case 'geracaoSenha':
        this.permissaoData = this.permissaoGeracaoSenha;
        break;
      case 'comercial':
        this.permissaoData = this.permissaoComercial;
        break;
      case 'suporte':
        this.permissaoData = this.permissaoSuporte;
        break;
      case 'desenvolvimento':
        this.permissaoData = this.permissaoDesenvolvimento;
        break;
      case 'qualidade':
        this.permissaoData = this.permissaoQualidade;
        break;
      case 'sistema':
        this.permissaoData = this.permissaoSistema;
        break;
    }

    this.permissoesTabs = tabValue;
  }

  atualizaCheckBox(propriedade: 'acessoRapidoListar' | 'acessoRapidoCadastrar', fkIdPermissao: number) {

    switch (this.permissoesTabs) {
      case 'geral':
        this.selecionaCheckBox(propriedade, fkIdPermissao, this.permissaoGeral);
        break;
      case 'ordemServico':
        this.selecionaCheckBox(propriedade, fkIdPermissao, this.permissaoOrdemServico);
        break;
      case 'geracaoSenha':
        this.selecionaCheckBox(propriedade, fkIdPermissao, this.permissaoGeracaoSenha);
        break;
      case 'comercial':
        this.selecionaCheckBox(propriedade, fkIdPermissao, this.permissaoComercial);
        break;
      case 'suporte':
        this.selecionaCheckBox(propriedade, fkIdPermissao, this.permissaoSuporte);
        break;
      case 'desenvolvimento':
        this.selecionaCheckBox(propriedade, fkIdPermissao, this.permissaoDesenvolvimento);
        break;
      case 'qualidade':
        this.selecionaCheckBox(propriedade, fkIdPermissao, this.permissaoQualidade);
        break;
      case 'sistema':
        this.selecionaCheckBox(propriedade, fkIdPermissao, this.permissaoSistema);
        break;
    }
  }

  public selecionaCheckBox(propriedade: 'acessoRapidoListar' | 'acessoRapidoCadastrar', fkIdPermissao: number, arrayPermissao: UsuarioAcessoRapido[] | null) {
    arrayPermissao?.map(obj => {
      if (obj.fkIdPermissao == fkIdPermissao) {
        obj[propriedade] = obj[propriedade] == 'N' ? 'S' : 'N';
      }
    });
  }

  public async salvar() {
    const arrayPai = new Array();

    const newArrayPai = arrayPai.concat(this.permissaoGeral,
      this.permissaoOrdemServico,
      this.permissaoGeracaoSenha,
      this.permissaoComercial,
      this.permissaoDesenvolvimento,
      this.permissaoSuporte,
      this.permissaoQualidade,
      this.permissaoSistema);
    
    const usuario = this._usuarioStorageService.get();
    const res = await this._usuarioAcessoRapidoService.salvar(newArrayPai, usuario);

    if (res) {
      usuario.permissoes = res;
      this._usuarioStorageService.set(usuario);
    }
    this.closed();
  }


  private limparCampos() {
    this.permissaoGeral = null;
    this.permissaoOrdemServico = null;
    this.permissaoGeracaoSenha = null;
    this.permissaoComercial = null;
    this.permissaoSuporte = null;
    this.permissaoDesenvolvimento = null;
    this.permissaoQualidade = null;
    this.permissaoSistema = null;
    this.permissaoData = null;
    this.arrayPai = [];
    this.permissoesTabs = 'geral';
  }
}
