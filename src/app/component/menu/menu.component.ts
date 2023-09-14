import { Component } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { HomeComponent } from 'src/app/component/home/home.component';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Usuario } from 'src/app/model/web/usuario';
import { AuthService } from 'src/app/service/auth/auth.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})

export class MenuComponent {

  MENUITEMS: any[] = [
    {
      state: "geral",
      name: "Geral",
      type: "sub",
      icon: "icofont icofont-globe",
      children: [
        {
          state: "versao-sistema",
          name: "Versão do Sistema",
          type: "link",
          children: [],
          permission: {
            rotina: "",
            item: "",
          },
        }
      ],
      permission: {
        rotina: "",
        item: "",
      },
    },
    {
      state: "ordemServico",
      name: "Ordem de Serviço",
      type: "sub",
      icon: "icofont icofont-file-exe",
      children: [
        {
          state: "ordem-servico",
          name: "OrdemServico",
          type: "link",
          children: [],
          permission: {
            rotina: "",
            item: "",
          },
        },
      ],
      permission: {
        rotina: "",
        item: "",
      },
    },
    {
      state: "desenvolvimento",
      name: "Desenvolvimento",
      type: "sub",
      icon: "icofont icofont-chart-histogram",
      children: [
        {
          state: "ticket",
          name: "Ticket",
          type: "sub",
          children: [
            {
              state: "alterar-ticket",
              name: "Alterar ticket",
              type: "link",
              permission: {
                rotina: "Ticket",
                item: "alterar",
              },
            },
          ],
          permission: {
            rotina: "",
            item: "",
          },
        },
        {
          state: "projeto",
          short_label: "P",
          name: "Projeto",
          type: "sub",
          children: [
            {
              state: "novo-projeto",
              name: "Novo Projeto",
              type: "link",
              permission: {
                rotina: "Projeto",
                item: "inserir",
              },
            },
            {
              state: "listar-projetos",
              name: "Listar Projetos",
              type: "link",
              permission: {
                rotina: "Projeto",
                item: "listar",
              },
            },
            {
              state: "gerar-plano-projeto",
              name: "Gerar Plano de Projeto",
              type: "link",
              permission: {
                rotina: "GerarPlanoProjeto",
                item: "inserir",
              },
            },
            {
              state: "compilar-versao-harbour-melhorada",
              name: "New Compilar Versão Harbour",
              type: "link",
              permission: {
                rotina: "compilarVersaoHarbour",
                item: "listar",
              },
            },
            {
              state: "release-notes",
              name: "Release Notes",
              type: "link",
              permission: {
                rotina: "ReleaseNotes",
                item: "listar",
              },
            },
          ],
          permission: {
            rotina: "",
            item: "",
          },
        },
        {
          state: "ata-reunioes",
          name: "Ata de Reuniões",
          type: "sub",
          children: [
            {
              state: "ata-alteracao-ticket",
              name: "Ata de Alteração de Ticket",
              type: "link",
              permission: {
                rotina: "AtaAlteracaoTicket",
                item: "inserir",
              },
            },
            {
              state: "ata-retrospectiva",
              name: "Ata Retrospectiva",
              type: "link",
              permission: {
                rotina: "AtaRetrospectiva",
                item: "inserir",
              },
            },
            {
              state: "ata-review",
              name: "Ata Review",
              type: "link",
              permission: {
                rotina: "AtaReview",
                item: "inserir",
              },
            },
            {
              state: "ata-sp1-sp2",
              name: "Ata SP1/SP2",
              type: "link",
              permission: {
                rotina: 'AtaSp1Sp2',
                item: 'inserir'
              }
            },
            {
              state: "lista-participantes-ata",
              name: "Lista participantes da ata",
              type: "link",
              permission: {
                rotina: '',
                item: ''
              }
            },
          ],
          permission: {
            rotina: "",
            item: "",
          },
        },
        {
          state: "apontamento-horas",
          short_label: "A",
          name: "Apontamento Desenvolv.",
          type: "sub",
          children: [
            {
              state: "novo-apontamento",
              name: "Novo Apontamento",
              type: "link",
              permission: {
                rotina: "ApontamentoDesenvolvimento",
                item: "inserir",
              },
            }
          ],
          permission: {
            rotina: "",
            item: "",
          },
        },
      ],
      permission: {
        rotina: "",
        item: "",
      },
    }
];

  _tokenCookie: TokenCookieService;
  usuario: Usuario = new Usuario;
  childrens =  new Array();

  constructor(private home: HomeComponent,
              private authService: AuthService,
              private usuarioStorageService: UsuarioStorageService,
              private _cookieService: CookieService){
    this._tokenCookie = new TokenCookieService(this._cookieService);
    this.usuario = usuarioStorageService.get();
  }

  getMenu(): any[]{
    return this.MENUITEMS;
  }

  getIndexItemMenu(comp: any){
    return this.MENUITEMS.indexOf(comp);
  }

  open(tab: any, link: boolean = false, item: any[]){
    if (link){
      switch (tab.state) {
        case 'versao-sistema':
          this.home.openVersao()
          break;
        case 'alterar-ticket':
          this.home.openTicket()
          break;
        case 'ordem-servico':
          this.home.openOrdemServico()
          break;
        case 'ata-alteracao-ticket':
          this.home.openAtaAlteracaoTicket()
          break;
        case 'ata-retrospectiva':
          this.home.openAtaRetrospectiva()
          break;
        case 'ata-review':
          this.home.openAtaReview()
          break;
        case 'ata-sp1-sp2':
          this.home.openAtaSp1Sp2()
          break;
        case 'lista-participantes-ata':
          this.home.openListaParticipantesAta()
        break;
        case 'listar-projetos':
          this.home.openListaProjetos()
        break;
        case 'novo-apontamento':
          this.home.openApontamentoHoras()
        break;
        case 'novo-projeto':
          this.home.openNovoProjeto()
        break;
        case 'gerar-plano-projeto':
          this.home.openGerarPlanoProjeto()
        break;
        case 'compilar-versao-harbour-melhorada':
          this.home.openCompilarVersaoHarbourMelhoradaComponent()
        break;
        case 'release-notes':
          this.home.openReleaseNotes()
        break;
        default:
          break;
      }
    }
  }

  permissoes(){
    let permissao = this.usuarioStorageService.get().permissoes;
  }

  logOff(){
    this.authService.logOff()
  }
}
