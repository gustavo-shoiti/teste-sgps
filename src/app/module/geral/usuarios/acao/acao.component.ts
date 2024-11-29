import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { UsuarioAcaoConst } from 'src/app/const/usuario-acao-const';
import { DepartamentoService } from 'src/app/service/web/departamento.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';

import { UsuarioAcaoService } from 'src/app/service/web/usuario-acao.service';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';
import { PermissionUtil } from 'src/app/util/permission-util';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-acao',
  templateUrl: './acao.component.html',
  styleUrls: ['./acao.component.scss']
})

export class AcaoComponent {

  formGroup!: FormGroup;

  usuario: Usuario = new Usuario();

  _gdUsuariosAcoes = new Array();
  _cmbDepartamentos = new Array();
  _cmbComplementoAcao = new Array();
  _cmbTecnicoAcao = new Array();

  cmbTecnico = new Array();
  cmbComplementoAcao = new Array();

  //FALTA VERIFICAR PERMISSOES
  permissaoInserir: boolean = false;
  permissaoExcluir: boolean = false;

  usarComplementoAcao: boolean = false;
  cmbDepartamentoAcao: boolean = false;
  cmbTecnicoAcao: boolean  = false;

  usarCmbUsuarioComplementoAcao: boolean = false;
  usarCmbCategoriaComplementoAcao: boolean = false;
  usarCmbProdutoComplementoAcao: boolean = false;
  usuarioAcaoInserir: boolean = false;
  visible: boolean = false;
  cardName: string = "acao"



  acoesUsuarioOptions = [{ value: UsuarioAcaoConst.SLA_OBRIGATORIO, label: "SLA Obrigatória" },
  { value: UsuarioAcaoConst.USUARIO_PASSAR_OS, label: "Usuário para passar O.S" },
  { value: UsuarioAcaoConst.USUARIO_FINALIZAR_TRANSFERIR_OS, label: "Finalizar/Transferir O.S" },
  { value: UsuarioAcaoConst.APONTAMENTO_PASSADO, label: "Apontamento passado" },
  { value: UsuarioAcaoConst.ALTERAR_PRODUTO_OS, label: "Alterar produto O.S" },
  { value: UsuarioAcaoConst.RECEBER_ALERTA_OS_OUTRO_USUARIO, label: "Receber alerta O.S Outro Usuario" },
  { value: UsuarioAcaoConst.FINALIZAR_TRANSFERIR_OS_CATEGORIA, label: "Finalizar OS Categoria" },
  { value: UsuarioAcaoConst.TRANSFERIR_OS_CATEGORIA, label: "Transferir OS Categoria" },
  { value: UsuarioAcaoConst.ALTERAR_OS_CATEGORIA, label: "Alterar OS Categoria" },
  { value: UsuarioAcaoConst.ALTERAR_ORDEM_PRIORIDADE_TICKET_LISTAGEM, label: "Alterar Ordem Prioridade Tickets" },
  { value: UsuarioAcaoConst.USUARIO_OS_MARCADA_COMO_TESTADO, label: "Usuário com O.S marcada como testado" },
  { value: UsuarioAcaoConst.FINALIZAR_OS_VINCULADA_EMPRESA_PARCEIRA, label: "Finalizar O.S Vinculado a Empresas Parceiras" },
  { value: UsuarioAcaoConst.USUARIOS_ALERTA_RENOVACAO_CERTIFICADO_ITAU, label: "Usuários para alerta de renovação certificado itaú:" },
  { value: UsuarioAcaoConst.ALTERAR_CLIENTE_COM_BUG, label: "Alterar Clientes com BUG" }];

  constructor(private _departamentoService: DepartamentoService,
    private _notificationService: NotificationService,
    private _usuarioService: UsuarioService,
    private _listarSgpsService: ListarSGPSService,
    private _usuarioAcaoService: UsuarioAcaoService,
    private _usuarioStorageService: UsuarioStorageService,
    private _cardManagerService: CardmanagerService) {
  }

  open() {
    this.usuario = this._usuarioStorageService.get();
    this.initForm();
    this.permissoes();
    this.cmbAcaoUsuario_change();
    this.listarDepartamento()
    this.visible = true;
  }

  closed() {
    this.visible = false;
  }

  private permissoes() {
    this.permissaoInserir = PermissionUtil.hasPermission(this._usuarioStorageService.get().permissoes, 'UsuarioAcao', 'inserir');
    this.permissaoExcluir = PermissionUtil.hasPermission(this._usuarioStorageService.get().permissoes, 'UsuarioAcao', 'excluir');
  }

  private initForm() {
    this.formGroup = new FormGroup({
      cmbAcaoUsuario: new FormControl('', Validators.required),
      cmbTecnicoAcao: new FormControl('', Validators.required),
      cmbUsuarioComplementoAcao: new FormControl('', Validators.required),
      cmbProdutoComplementoAcao: new FormControl('', Validators.required),
      cmbCategoriaComplementoAcao: new FormControl('', Validators.required),
      cmbDepartamentoAcao: new FormControl(''),
    });
  }

  private async listarUsuariosAcoes(filtros: Filtro[]) {
    try {
      let res = await this._usuarioAcaoService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._gdUsuariosAcoes = res.data.body;
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  private async listarUsuarioComplementoAcao() {
    try {
      let filtros = new Array<Filtro>();
      filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, 'N'));
      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.cmbComplementoAcao = res.data.body;
        this._cmbComplementoAcao = this.cmbComplementoAcao.map(
          (usrComplAcao) => new Option(`${usrComplAcao.fkIdVendedor} - ${usrComplAcao.nomeTecnico}`, usrComplAcao.fkIdVendedor)
        );
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  private async listarCategoriaComplementoAcao() {
    try {
      let res = await this._listarSgpsService.listar_categorias();
      if (AmfUtil.validarResponse(res)) {
        this.cmbComplementoAcao = Object.assign([], res.data.body);
        this._cmbComplementoAcao = this.cmbComplementoAcao[0]["DADOS"].map(
          (cateComplAcao: any) => new Option(`${cateComplAcao.codigo} - ${cateComplAcao.descricao}`, cateComplAcao.codigo)
        );
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  private async listarProdutoComplementoAcao() {
    try {
      let res = await this._listarSgpsService.listar_produtos();
      if (AmfUtil.validarResponse(res)) {
        this.cmbComplementoAcao = res.data.body;
        this._cmbComplementoAcao = this.cmbComplementoAcao[0]['DADOS'].map(
          (prodComplAcao: any) => new Option(`${prodComplAcao.codigo} - ${prodComplAcao.descricao}`, prodComplAcao.codigo)
        );
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  private async listarDepartamento() {
    try {
      let res = await this._departamentoService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        let departamentoResult = res.data.body;
        this._cmbDepartamentos = departamentoResult.map(
          (dept: any) => new Option(`${dept.nome}`, dept.id)
        );
        this.listarUsuarioAcao();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarUsuarioAcao() {
    try {
      let filtros = new Array<Filtro>();
      filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, 'N'));
      if (this.formGroup.controls['cmbDepartamentoAcao'].value != "") {
        filtros.push(new Filtro(FiltroConst.USUARIO_ID_DEPARTAMENTO, this.formGroup.controls['cmbDepartamentoAcao'].value));
      }
      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.onResultListarUsuarioAcao(res.data.body);
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  private onResultListarUsuarioAcao(res: any) {
    this.cmbTecnico = res;
    this._cmbTecnicoAcao = this.cmbTecnico.map(
      (usrComplAcao) => new Option(`${usrComplAcao.fkIdVendedor} - ${usrComplAcao.nomeTecnico}`, usrComplAcao.id)
    );
    this.cmbTecnico.forEach((tecnico, i) => {
      if (this.usarComplementoAcao && this.formGroup.controls['cmbUsuarioComplementoAcao'].value != "") {
        if ((this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.USUARIO_PASSAR_OS ||
          this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.RECEBER_ALERTA_OS_OUTRO_USUARIO) &&
          (this.cmbTecnico[i].id == this.formGroup.controls['cmbUsuarioComplementoAcao'].value)) {
          this._cmbTecnicoAcao.splice(i);
        }
      }
      this._gdUsuariosAcoes.forEach(usuarioAcao => {

        if (usuarioAcao.fkIdUsuario == this.cmbTecnico[i].id) {
          this._cmbTecnicoAcao.splice(i)
        }
      });
    });

    this._cmbTecnicoAcao = this.cmbTecnico.map(
      (usrComplAcao) => new Option(`${usrComplAcao.id} - ${usrComplAcao.nome}`, usrComplAcao.id)
    );

  }

  adicionarTecnico() {
    let retorno = false;
    this.usuario.permissoes.forEach(usuarioPermissao => {
      if (usuarioPermissao.permissao.rotina == "UsuarioAcao") {
        if (usuarioPermissao.inserir == "S") {
          this.usuarioAcaoInserir = true;
        }
      }
    });

    if(!this.usuarioAcaoInserir){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Você não tem as Permissoes Necessárias para Adicionar Ações a Usuários");
      return;
    }

    if(this.formGroup.controls['cmbTecnicoAcao'].value == ""){
      return;
    }

    this._gdUsuariosAcoes.forEach(usu => {
      if(usu.fkIdUsuario == this.formGroup.controls['cmbTecnicoAcao'].value){
        this._cmbTecnicoAcao.splice(this._cmbTecnicoAcao.indexOf(this.formGroup.controls['cmbTecnicoAcao'].value), 1);
        this.formGroup.controls['cmbTecnicoAcao'].setValue("");
        this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "O Usuario " + usu.nome + " já tem uma Ação Obrigátoria");
        retorno = true;
      }
    });

    if(retorno){
      return;
    }

    let tecnicoAcao = this.cmbTecnico.find(tecnico => tecnico.id == this.formGroup.controls['cmbTecnicoAcao'].value);

    let usuarioAcao: UsuarioAcao = new UsuarioAcao();
    usuarioAcao.acao = this.formGroup.controls['cmbAcaoUsuario'].value;
    usuarioAcao.nomeTecnico = tecnicoAcao.nome;
    usuarioAcao.fkIdUsuario = tecnicoAcao.id;
    usuarioAcao.fkIdTecnico = tecnicoAcao.fkIdVendedor;
    usuarioAcao.complementoAcao = 0;

    if( this.usarComplementoAcao ){
      if ( this.formGroup.controls['cmbAcaoUsuario'].value== UsuarioAcaoConst.USUARIO_PASSAR_OS ){
        usuarioAcao.complementoAcao = this.formGroup.controls['cmbUsuarioComplementoAcao'].value;
      } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.USUARIO_FINALIZAR_TRANSFERIR_OS ){
        usuarioAcao.complementoAcao = this.formGroup.controls['cmbUsuarioComplementoAcao'].value;
      } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.ALTERAR_CATEGORIA_OS ) {
        usuarioAcao.complementoAcao = this.formGroup.controls['cmbCategoriaComplementoAcao'].value;
      } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.ALTERAR_PRODUTO_OS ) {
        usuarioAcao.complementoAcao = this.formGroup.controls['cmbProdutoComplementoAcao'].value
      } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.RECEBER_ALERTA_OS_OUTRO_USUARIO ) {
        usuarioAcao.complementoAcao = this.formGroup.controls['cmbUsuarioComplementoAcao'].value;
      } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.FINALIZAR_TRANSFERIR_OS_CATEGORIA) {
        usuarioAcao.complementoAcao = this.formGroup.controls['cmbCategoriaComplementoAcao'].value;
      } else if (this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.TRANSFERIR_OS_CATEGORIA) {
        usuarioAcao.complementoAcao = this.formGroup.controls['cmbCategoriaComplementoAcao'].value;
      } else if (this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.ALTERAR_OS_CATEGORIA) {
        usuarioAcao.complementoAcao = this.formGroup.controls['cmbCategoriaComplementoAcao'].value;
      }
    }

    this._gdUsuariosAcoes.push( usuarioAcao );

    this.cmbTecnico.splice( this.cmbTecnico.indexOf(tecnicoAcao) , 1 );
    this._cmbTecnicoAcao = this.cmbTecnico.map(
      (usrComplAcao) => new Option(`${usrComplAcao.fkIdVendedor} - ${usrComplAcao.nomeTecnico}`, usrComplAcao.id)
    );

    this._gdUsuariosAcoes = [... this._gdUsuariosAcoes]
    this.formGroup.controls['cmbTecnicoAcao'].setValue("");

  }

  btnInserirTecnico_click(){
    this.usuario.permissoes.forEach(usuarioPermissao => {
      if (usuarioPermissao.permissao.rotina == "UsuarioAcao") {
        if (usuarioPermissao.inserir == "S") {
          this.usuarioAcaoInserir = true;
        }
      }
    });

    if(!this.usuarioAcaoInserir){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Você não tem as Permissoes Necessárias para Adicionar Ações a Usuários");
      return;
    }

    this.cmbTecnico.forEach(usuario => {
      let paraUsuario = false;

      this._gdUsuariosAcoes.forEach(usu => {
        if(usu.fkIdUsuario == usuario.id){
          this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "O Usuario " + usuario.nome + " já tem uma Ação Obrigátoria");
          paraUsuario = true;
          return;
        }
      });

      if(paraUsuario){
        return;
      }

      let usuarioAcao: UsuarioAcao = new UsuarioAcao();
      usuarioAcao.acao = this.formGroup.controls['cmbAcaoUsuario'].value;
      usuarioAcao.nomeTecnico = usuario.nome;
      usuarioAcao.fkIdUsuario = usuario.id;
      usuarioAcao.fkIdTecnico = usuario.fkIdVendedor;
      usuarioAcao.complementoAcao = 0;

      if( this.usarComplementoAcao ){
        if ( this.formGroup.controls['cmbAcaoUsuario'].value.value == UsuarioAcaoConst.USUARIO_PASSAR_OS ){
          usuarioAcao.complementoAcao = this.formGroup.controls['cmbUsuarioComplementoAcao'].value;
        } else if ( this.formGroup.controls['cmbAcaoUsuario'].value.value == UsuarioAcaoConst.USUARIO_FINALIZAR_TRANSFERIR_OS ){
          usuarioAcao.complementoAcao = this.formGroup.controls['cmbUsuarioComplementoAcao'].value;
        } else if ( this.formGroup.controls['cmbAcaoUsuario'].value.value == UsuarioAcaoConst.ALTERAR_CATEGORIA_OS ) {
          usuarioAcao.complementoAcao = this.formGroup.controls['cmbCategoriaComplementoAcao'].value;
        } else if ( this.formGroup.controls['cmbAcaoUsuario'].value.value == UsuarioAcaoConst.ALTERAR_PRODUTO_OS ) {
          usuarioAcao.complementoAcao = this.formGroup.controls['cmbProdutoComplementoAcao'].value
        } else if ( this.formGroup.controls['cmbAcaoUsuario'].value.value == UsuarioAcaoConst.RECEBER_ALERTA_OS_OUTRO_USUARIO ) {
          usuarioAcao.complementoAcao = this.formGroup.controls['cmbUsuarioComplementoAcao'].value;
        } else if ( this.formGroup.controls['cmbAcaoUsuario'].value.value == UsuarioAcaoConst.FINALIZAR_TRANSFERIR_OS_CATEGORIA) {
          usuarioAcao.complementoAcao = this.formGroup.controls['cmbCategoriaComplementoAcao'].value;
        } else if (this.formGroup.controls['cmbAcaoUsuario'].value.value == UsuarioAcaoConst.TRANSFERIR_OS_CATEGORIA) {
          usuarioAcao.complementoAcao = this.formGroup.controls['cmbCategoriaComplementoAcao'].value;
        } else if (this.formGroup.controls['cmbAcaoUsuario'].value.value == UsuarioAcaoConst.ALTERAR_OS_CATEGORIA) {
          usuarioAcao.complementoAcao = this.formGroup.controls['cmbCategoriaComplementoAcao'].value;
        }
      }

      this._gdUsuariosAcoes.push( usuarioAcao );
    });

    this._gdUsuariosAcoes = [... this._gdUsuariosAcoes]
    this.formGroup.controls['cmbTecnicoAcao'].setValue("");
  }

  cmbAcaoUsuario_change() {
    if (this.formGroup.controls['cmbAcaoUsuario'].value == "") {
      this.usarComplementoAcao = false;
      this.cmbDepartamentoAcao = false;
      this.cmbTecnicoAcao = false;
      this._gdUsuariosAcoes = new Array();
      return;
    }

    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.USUARIO_ACAO_ACAO, this.formGroup.controls['cmbAcaoUsuario'].value));
    this.usarComplementoAcao = false;
    this.cmbDepartamentoAcao = true;
    this.cmbTecnicoAcao = true;
    this._gdUsuariosAcoes = new Array();
    this.usarCmbUsuarioComplementoAcao = false;
    this.usarCmbCategoriaComplementoAcao = false;
    this.usarCmbProdutoComplementoAcao = false;

    switch (this.formGroup.controls['cmbAcaoUsuario'].value) {
      case UsuarioAcaoConst.FINALIZAR_OS_VINCULADA_EMPRESA_PARCEIRA:
        this.listarUsuariosAcoes(filtros);
        break;
      case UsuarioAcaoConst.USUARIOS_ALERTA_RENOVACAO_CERTIFICADO_ITAU:
        {

          break;
        }
      case UsuarioAcaoConst.SLA_OBRIGATORIO: {
        this._cmbComplementoAcao = new Array();
        this.listarUsuariosAcoes(filtros);
        break;
      }
      case UsuarioAcaoConst.USUARIO_PASSAR_OS:
      case UsuarioAcaoConst.USUARIO_FINALIZAR_TRANSFERIR_OS:
      case UsuarioAcaoConst.RECEBER_ALERTA_OS_OUTRO_USUARIO: {
        this.listarUsuarioComplementoAcao();
        this.usarComplementoAcao = true;
        this.usarCmbUsuarioComplementoAcao = true;
        break;
      }
      case UsuarioAcaoConst.APONTAMENTO_PASSADO: {
        this.listarUsuariosAcoes(filtros);
        break;
      }
      case UsuarioAcaoConst.ALTERAR_CATEGORIA_OS: {
        this.listarCategoriaComplementoAcao();
        this.usarComplementoAcao = true;
        this.usarCmbCategoriaComplementoAcao = true;
        break;
      }
      case UsuarioAcaoConst.ALTERAR_PRODUTO_OS: {
        this.listarProdutoComplementoAcao();
        this.usarComplementoAcao = true;
        this.usarCmbProdutoComplementoAcao = true;
        break;
      }
      case UsuarioAcaoConst.FINALIZAR_TRANSFERIR_OS_CATEGORIA:
      case UsuarioAcaoConst.TRANSFERIR_OS_CATEGORIA:
      case UsuarioAcaoConst.ALTERAR_OS_CATEGORIA: {
        this.listarCategoriaComplementoAcao();
        this.usarComplementoAcao = true;
        this.usarCmbCategoriaComplementoAcao = true;
        break;
      }
      case UsuarioAcaoConst.USUARIO_OS_MARCADA_COMO_TESTADO:
      case UsuarioAcaoConst.ALTERAR_ORDEM_PRIORIDADE_TICKET_LISTAGEM: {
        this.listarUsuariosAcoes(filtros);
        this.usarComplementoAcao = false;
        this.usarCmbUsuarioComplementoAcao = false;
        break;
      }
    }
  }

  cmbProdutoComplementoAcao_change() {
    this._gdUsuariosAcoes = new Array();
    if (this.formGroup.controls['cmbProdutoComplementoAcao'].value) {
      this._gdUsuariosAcoes = new Array();
      let filtros = new Array;
      filtros.push(new Filtro(FiltroConst.USUARIO_ACAO_ACAO, this.formGroup.controls['cmbAcaoUsuario'].value));
      filtros.push(new Filtro(FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbProdutoComplementoAcao'].value));
      this.listarUsuariosAcoes(filtros);
      this.listarUsuarioAcao();
    }
  }

  cmbCategoriaComplementoAcao_change() {
    this._gdUsuariosAcoes = new Array();
    if (this.formGroup.controls['cmbCategoriaComplementoAcao'].value) {
      this._gdUsuariosAcoes = new Array();
      let filtros = new Array;
      filtros.push(new Filtro(FiltroConst.USUARIO_ACAO_ACAO, this.formGroup.controls['cmbAcaoUsuario'].value));
      filtros.push(new Filtro(FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbCategoriaComplementoAcao'].value));
      this.listarUsuariosAcoes(filtros);
      this.listarUsuarioAcao();
    }
  }

  excluirTecnicoAcao(row: any) {
    this._gdUsuariosAcoes.splice(this._gdUsuariosAcoes.indexOf(row), 1)
    this._gdUsuariosAcoes = [... this._gdUsuariosAcoes]
    this.listarUsuarioAcao();
  }

  cmbUsuarioComplementoAcao_change() {
    this._gdUsuariosAcoes = new Array();
    if (this.formGroup.controls['cmbUsuarioComplementoAcao'].value) {
      this._gdUsuariosAcoes = new Array();
      let filtros = new Array;
      filtros.push(new Filtro(FiltroConst.USUARIO_ACAO_ACAO, this.formGroup.controls['cmbAcaoUsuario'].value));
      filtros.push(new Filtro(FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbUsuarioComplementoAcao'].value));

      this.listarUsuariosAcoes(filtros);
      this.listarUsuarioAcao();
    }
  }

  async salvar(){
    if(!this.formGroup.controls['cmbAcaoUsuario'].value){
      return;
    }

    let filtros = new Array();

    filtros.push(new Filtro(FiltroConst.USUARIO_ACAO_ACAO, this.formGroup.controls['cmbAcaoUsuario'].value));

    if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.USUARIO_PASSAR_OS ) {
      filtros.push( new Filtro( FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbUsuarioComplementoAcao'].value));
    } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.USUARIO_FINALIZAR_TRANSFERIR_OS ) {
      filtros.push( new Filtro( FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbUsuarioComplementoAcao'].value));
    } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.ALTERAR_CATEGORIA_OS ) {
      filtros.push( new Filtro( FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbCategoriaComplementoAcao'].value));
    } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.ALTERAR_PRODUTO_OS ) {
      filtros.push( new Filtro( FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbProdutoComplementoAcao'].value));
    } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.RECEBER_ALERTA_OS_OUTRO_USUARIO ) {
      filtros.push( new Filtro( FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbUsuarioComplementoAcao'].value));
    } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.FINALIZAR_TRANSFERIR_OS_CATEGORIA) {
      filtros.push( new Filtro( FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbCategoriaComplementoAcao'].value));
    } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.TRANSFERIR_OS_CATEGORIA) {
      filtros.push( new Filtro( FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbCategoriaComplementoAcao'].value));
    } else if ( this.formGroup.controls['cmbAcaoUsuario'].value == UsuarioAcaoConst.ALTERAR_OS_CATEGORIA) {
      filtros.push( new Filtro( FiltroConst.USUARIO_ACAO_COMPLEMENTO_ACAO, this.formGroup.controls['cmbCategoriaComplementoAcao'].value));
    }

    try {
      let res = await this._usuarioAcaoService.salvar(this._gdUsuariosAcoes,filtros)
      if(AmfUtil.validarResponse(res)){
        this._gdUsuariosAcoes = []
        this.initForm()
        this.formGroup.controls['cmbAcaoUsuario'].setValue("");
        await this.listarDepartamento();
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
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
