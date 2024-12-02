import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AmfUtil } from 'src/app/util/amf-util';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { UsuarioEquipe } from 'src/app/model/web/usuario-equipe';
import { Projeto } from 'src/app/model/web/projeto';
import { Feriado } from 'src/app/model/web/feriado';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { Equipe } from 'src/app/model/web/equipe';
import { Usuario } from 'src/app/model/web/usuario';
import { NotificationConst } from 'src/app/const/notification-const';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { environment } from 'src/environments/environment';
import { HomeComponent } from 'src/app/component/home/home.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-tela-filtro-apontamento-projeto',
  templateUrl: './tela-filtro-apontamento-projeto.component.html',
  styleUrls: ['./tela-filtro-apontamento-projeto.scss']
})

export class TelaFiltroApontamentoProjetoComponent {
  @Output() close = new EventEmitter();

  formulario!: FormGroup;

  projetoAnterior: Projeto = new Projeto;
  feriadoProjetoAnterior: Feriado = new Feriado;
  feriadoProjetoAtual: Feriado = new Feriado;

  titulo = 'Selecione o Apontamento';
  equipes: UsuarioEquipe[] = [];
  usuario: Usuario = new Usuario;
  projetos: Projeto[] = [];
  selectEquipes: UsuarioEquipe[] = [];
  selectedEquipe: UsuarioEquipe = new UsuarioEquipe;
  selectedProjeto: Projeto = new Projeto;

  selectMes: number = 0;
  selectAno: number = 0;
  gdDados: number = 0;

  visible: boolean = false
  cardName: string = "tela-filtro-apontamento-projeto"

  constructor(private _usuarioStorage: UsuarioStorageService,
    private _projetoService: ProjetoService,
    private _notificacaoService: NotificationService,
    private _homeComponet: HomeComponent,
    private _cardManagerService: CardmanagerService) { }

  open() {
    this.usuario = this._usuarioStorage.get();
    this.carregarEquipes();
    this.visible = true
  }

  async carregarEquipes() {
    this.equipes = this.usuario.equipes;
    this.popularCmbEquipes();
  }

  async onChangeEquipe() {
    let filtros: Filtro[] = [];
    let filtro: Filtro;

    filtro = new Filtro(FiltroConst.PROJETO_ID_EQUIPE, this.selectedEquipe.equipe.id.toString());
    filtros.push(filtro);
    try {
      const res = await this._projetoService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.projetos = res.data.body;
        
        this.selectedProjeto = this.usuario.equipes[0].equipe.projetoAtivo;

        for (let projeto of this.projetos) {
          if (this.selectedProjeto.milestoneAtivo == projeto.milestoneAtivo) {
            this.selectedProjeto = projeto;
            break;
          }
        }
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  popularCmbEquipes() {
    for (let equipe of this.equipes) {
      this.selectEquipes.push(equipe);
    }

    this.selectedEquipe = this.selectEquipes[0];
    this.onChangeEquipe();
  }

  onClickRelatorio() {
    if (this.selectedEquipe.id > 0) {
      let link = "";
      
      if (this.selectedEquipe.equipe.semProjeto) {
        let equipeSemProjeto: Equipe = this.selectedEquipe.equipe;
        let mes: number = 1;
        let ano: number = 2021;

        link = environment.urlHost + "/relatorio/RelatorioApontamentoSemProjeto.php?equipe=" + equipeSemProjeto.id + "&mes=" + mes + "&ano=" + ano;
        window.open(link + "','','scrollbars=yes, resizable=yes, height=500, width=800, top=0, left=0, scrollbars=2'");
      } else {
        let idProjeto: string = this.selectedProjeto.id.toString();
        link = environment.urlHost + "/relatorio/RelatorioApontamentoDev.php?projeto=" + idProjeto;
        window.open(link + "','','scrollbars=yes, resizable=yes, height=500, width=800, top=0, left=0, scrollbars=2'");
      }
    } else {

    }
  }

  onClickApontamento() {
    this.localizarProjetoAnterior();
    const dataAtual = new Date();
    if (this.selectedEquipe.id > 0) {
      
      if (this.selectedEquipe.equipe.semProjeto) {
        let equipeSemProjeto: Equipe = this.selectedEquipe.equipe;
        let mes: number = this.selectMes;
        let ano: number = this.selectAno;

        if (dataAtual.getFullYear() == ano && dataAtual.getMonth() == mes) {
          // this.modalApPro.alterar(this.selectedProjeto, this.projetoAnterior, this.usuario, equipeSemProjeto, mes, ano, Equipe.EQUIPE_DESENVOLVIMENTO);
          this._homeComponet.apontamentoProjeto.alterar(this.selectedProjeto, this.projetoAnterior, this.usuario, equipeSemProjeto, mes, ano, Equipe.EQUIPE_DESENVOLVIMENTO)
        } else {
          this._homeComponet.apontamentoProjeto.visualizar(this.selectedProjeto, this.projetoAnterior, this.usuario, equipeSemProjeto, mes, ano, Equipe.EQUIPE_DESENVOLVIMENTO)
          // this.modalApPro.visualizar(this.selectedProjeto, this.projetoAnterior, this.usuario, equipeSemProjeto, mes, ano, Equipe.EQUIPE_DESENVOLVIMENTO);
        }
      } else {
        if (this.selectedProjeto.id == Number(this.selectedEquipe.equipe.projetoAtivo.id)) {
          this._homeComponet.apontamentoProjeto.alterar(this.selectedProjeto, this.projetoAnterior, this.usuario, new Equipe , 0, 0, Equipe.EQUIPE_DESENVOLVIMENTO);
        } else {
          this._homeComponet.apontamentoProjeto.visualizar(this.selectedProjeto, this.projetoAnterior, this.usuario, new Equipe , 0, 0, Equipe.EQUIPE_DESENVOLVIMENTO);
        }
      }
    }
  }

  localizarProjetoAnterior() {
    let projetoIgual: boolean = false;
    //pegar o projetoAnterior
    for (let projeto of this.projetos) {
      if (projetoIgual) {
        this.projetoAnterior = projeto;
        break;
      }
      if (projeto.id == this.selectedProjeto.id) {
        projetoIgual = true;
      }
    }
  }

  onClose() {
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
