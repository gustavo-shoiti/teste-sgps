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
      icon: "",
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
      icon: "",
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
      icon: "",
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
        default:
          break;
      }
    }
  }

  permissoes(){
    let permissao = this.usuarioStorageService.get().permissoes;
    let menu
    permissao.forEach(element => {

    });
  }

  logOff(){
    this.authService.logOff()
  }
}
