import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { Component, HostListener } from '@angular/core';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationConst } from 'src/app/const/notification-const';
import { PermissionUtil } from 'src/app/util/permission-util';
import { Equipe } from 'src/app/model/web/equipe';
import { HomeComponent } from 'src/app/component/home/home.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-listar-projetos',
  templateUrl: './listar-projetos.component.html',
  styleUrls: ['./listar-projetos.component.scss']
})
export class ListarProjetosComponent{
  rows: any[] = [];
  filtro: any[] = [];
  colunas = [
    {name: 'Código', value: 'id'},
    {name: 'Projeto', value: 'milestoneAtivo'},
    {name: 'URL Itens Configuração', value: 'urlItensConfiguracao'},
    {name: 'Data início', value: 'dtInicioProj'},
    {name: 'Data fim', value: 'dtFimProj'},
    {name: 'Qtde de Baseline', value: 'qtdeBaseline'},
    {name: 'Equipe Reunião Mensal', value: 'equipeReuniaoMensal'},
  ]
  quantidade: number = 100;
  opcao: string = '';
  dataDe: string = '';
  dataAte: string = '';
  customize: boolean = false;

  permissaoInserir: Boolean = false;
  permissaoAlterar: Boolean = false;
  permissaoExcluir: Boolean = false;
  visible: boolean = false
  cardName: string = "listar-projetos"

  constructor(private equipeService: EquipeService,
              private projetoService: ProjetoService,
              private notificationService: NotificationService,
              private alertService: AlertService,
              private usuarioStorageService: UsuarioStorageService,
              private _homeComponent: HomeComponent,
              private _cardManagerService: CardmanagerService) {
              }

  open(){
    this.loadEquipes();
    this.loadPermissao();
    this.visible = true;
  }

  async loadPermissao() {
    this.permissaoInserir = PermissionUtil.hasPermission(this.usuarioStorageService.get().permissoes, 'Projeto', 'inserir');
    this.permissaoAlterar = PermissionUtil.hasPermission(this.usuarioStorageService.get().permissoes, 'Projeto', 'alterar');
    this.permissaoExcluir = PermissionUtil.hasPermission(this.usuarioStorageService.get().permissoes, 'Projeto', 'excluir');
  }

  mostrarColunas() {
    this.customize = !this.customize;
  }

  async loadEquipes() {
    try {
      let res = await this.equipeService.listar([]);
      if (AmfUtil.validarResponse(res)) {
        this.filtro = res.data.body.map(
          (equipe: Equipe) => new Option(equipe.descricao, equipe.id.toString())
        );
      }
    } catch (e: any) {
      console.error(e);
      this.notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async loadProjetos() {
    let filtros:Filtro[] = [];
    if (this.opcao !== '') {
      filtros.push(new Filtro(FiltroConst.PROJETO_ID_EQUIPE, this.opcao));
    }
    filtros.push(new Filtro(FiltroConst.PROJETO_DATA_DE, this.dataDe !== '' ? this.dataDe : '1901-01-01'));
    filtros.push(new Filtro(FiltroConst.PROJETO_DATA_ATE, this.dataAte !== '' ? this.dataAte : '2099-12-31'));
    try {
      let res = await this.projetoService.listar(filtros, this.quantidade);
      if (AmfUtil.validarResponse(res)) {
        this.rows = res.data.body;
      }
    } catch (e: any) {
      console.error(e);
      this.notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  abrirNovoProjeto(){
    this._homeComponent.novoProjeto.open();
    this._homeComponent.novoProjeto.apenasVisualizar = true;
    this._homeComponent.novoProjeto.copiarProjeto = false;
    this._homeComponent.novoProjeto.novoProjeto();
  }

  visualizar(row: any) {
    this._homeComponent.novoProjeto.open();
    this._homeComponent.novoProjeto.apenasVisualizar = true;
    this._homeComponent.novoProjeto.copiarProjeto = false;
    this._homeComponent.novoProjeto.alterarRegistro(row.id);
  }

  alterar(row: any) {
    this._homeComponent.novoProjeto.open();
    this._homeComponent.novoProjeto.apenasVisualizar = false;
    this._homeComponent.novoProjeto.copiarProjeto = false;
    this._homeComponent.novoProjeto.alterarRegistro(row.id);
  }

  copiar(row: any) {
    this._homeComponent.novoProjeto.apenasVisualizar = false;
    this._homeComponent.novoProjeto.localizar(row.id, true)
    this._homeComponent.novoProjeto.title = "Novo Projeto";
    this._homeComponent.novoProjeto.open();
  }

  async excluir(row: any){
    await this.alertService.questionYesNo('Atenção', `Deseja excluir o projeto ${row.milestoneAtivo}?`, () => this.excluirConfirm(row.id), () => {})
  }

  async excluirConfirm(id: number) {
    this.projetoService.excluir(id).then(
      () => {this.notificationService.success(NotificationConst.TITLE_SUCCESS, 'Projeto excluido com sucesso!');}
    ).catch(
      (e) => {this.notificationService.error(NotificationConst.TITLE_WARNING, e.message);}
    );
    this.loadProjetos();
  }

  onClose(){
    this.visible = false;
    this._cardManagerService.removeCard(this.cardName);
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

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
