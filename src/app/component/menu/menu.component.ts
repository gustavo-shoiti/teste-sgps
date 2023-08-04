import { Component, Injectable, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { HomeComponent } from 'src/app/component/home/home.component';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { AuthService } from 'src/app/service/auth/auth.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';

const MENUITEMS: any[] = [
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

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})

export class MenuComponent {

  private _tokenCookie: TokenCookieService;

  childrens =  new Array();

  constructor(private home: HomeComponent,
              private authService: AuthService,
              private usuarioStorageService: UsuarioStorageService,
              private _cookieService: CookieService){
    this._tokenCookie = new TokenCookieService(this._cookieService);
  }

  getMenu(): any[]{
    return MENUITEMS;
  }

  getIndexItemMenu(comp: any){
    return MENUITEMS.indexOf(comp);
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
