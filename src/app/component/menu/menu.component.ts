import { Component, HostListener } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { HomeComponent } from 'src/app/component/home/home.component';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioPermissao } from 'src/app/model/web/usuario-permissao';
import { AuthService } from 'src/app/service/auth/auth.service';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { CardComponent } from 'src/app/shared/card/card.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})

export class MenuComponent {

  MENU: any[] = []

  MENUITEMCV: any[] = [
    {
      state: "suporte",
      name: "Suporte",
      type: "sub",
      icon: "icofont icofont-chart-histogram",
      children: [
        {
          state: "controle-visita",
          name: "Controle de visita",
          type: "sub",
          children: [
            {
              state: "novo-controle-visita",
              name: "Novo Controle de Visita",
              type: "link",
              permission: {
                rotina: "ControleDeVisita",
                item: "inserir",
              },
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
    },
  ];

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
        },
        {
          state: "alterar-senha",
          name: "Alterar Senha",
          type: "link",
          children: [],
          permission: {
            rotina: "",
            item: "",
          },
        },
        {
          state: "usuarios",
          name: "Usuários",
          type: "sub",
          children: [
            {
              state: "novo-usuario",
              name: "Novo usuário",
              type: "link",
              permission: {
                rotina: "Usuario",
                item: "inserir",
              },
            },
            {
              state: "listagem-usuario",
              name: "Listagem de Usuário",
              type: "link",
              permission: {
                rotina: "",
                item: "",
              },
            },
            {
              state: "acao",
              name: "Ação",
              type: "link",
              permission: {
                rotina: "UsuarioAcao",
                item: "listar",
              },
            },
            {
              state: "listagem-acessos-rapidos",
              name: "Acessos Rápidos",
              type: "link",
              permission: {
                rotina: "",
                item: "",
              },
            },
            {
              state: "agendamentos-rapidos",
              name: "Agendamentos Rápidos",
              type: "link",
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
          state: "treinamento",
          name: "Treinamento",
          type: "sub",
          children: [
            {
              state: "novo-treinamento",
              name: "Novo Treinamento",
              type: "link",
              permission: {
                rotina: "Treinamento",
                item: "inserir",
              },
            },
            {
              state: "listagem-treinamento",
              name: "Listagem de Treinamento",
              type: "link",
              permission: {
                rotina: "Treinamento",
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
          state: "cadastro-tabelas",
          name: "Cadastro de Tabelas",
          type: "sub",
          children: [
            {
              state: "instituicao-treinamento",
              name: "Instituição de Treinamento",
              type: "link",
              permission: {
                rotina: "InstituicaoTreinamento",
                item: "listar",
              },
            },
            {
              state: "pessoas",
              name: "Pessoas",
              type: "link",
              permission: {
                rotina: "Pessoa",
                item: "listar",
              },
            },
          ],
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
          state: "nova-ordem-servico",
          name: "Nova ordem de serviço",
          type: "link",
          children: [],
          permission: {
            rotina: "OrdemDeServico",
            item: "inserir",
          },
        },
        {
          state: "ordem-servico",
          name: "Ordem de Serviço",
          type: "link",
          children: [],
          permission: {
            rotina: "",
            item: "",
          },
        },
        {
          state: "listagem-ordem-servico",
          name: "List. ordem de serviço",
          type: "link",
          children: [],
          permission: {
            rotina: "OrdemDeServico",
            item: "listar",
          },
        },
        {
          state: "reabrir-ordem-servico",
          name: "Reabrir Ordem de Serviço",
          type: "link",
          children: [],
          permission: {
            rotina: "ReabrirOrdemDeServico",
            item: "alterar",
          }
        },
        {
          state: "cadastro-tabelas",
          name: "Cadastro de tabelas",
          type: "sub",
          children: [
            {
              state: "modulos-produto",
              name: "Modulos de Produto",
              type: "link",
              children: [],
              permission: {
                rotina: "ModuloProduto",
                item: "listar",
              },
            },
          ],
          permission: {
            rotina: "OrdemDeServico",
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
      state: "suporte",
      name: "Suporte",
      type: "sub",
      icon: "icofont icofont-chart-histogram",
      children: [
        {
          state: "agendamento",
          name: "Agendamento",
          type: "sub",
          children: [
            {
              state: "agendar-tecnico",
              name: "Agendar Técnico",
              type: "link",
              children: [],
              permission: {
                rotina: "AgendamentoDeTecnico",
                item: "inserir",
              },
            },
          ],
          permission: {
            rotina: "",
            item: "",
          },
        },
        {
          state: "monitor-operacoes",
          name: "Monitor de operações",
          type: "link",
          children: [],
          permission: {
            rotina: "MonitorDeOperacoes",
            item: "listar",
          },
        },
        {
          state: "controle-visita",
          name: "Controle de visita",
          type: "sub",
          children: [
            {
              state: "novo-controle-visita",
              name: "Novo Controle de Visita",
              type: "link",
              permission: {
                rotina: "ControleDeVisita",
                item: "inserir",
              },
            },
            {
              state: "controle-visitas",
              name: "Controle de Visitas",
              type: "link",
              permission: {
                rotina: "ControleDeVisita",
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
          state: "relatorios-suporte",
          name: "Relatórios",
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
              state: "listar-ticket",
              name: "Listar ticket",
              type: "link",
              permission: {
                rotina: 'Ticket',
                item: 'listar'
              }
            },
            {
              state: "alterar-ticket",
              name: "Alterar ticket",
              type: "link",
              permission: {
                rotina: "Ticket",
                item: "alterar",
              },
            },
            {
              state: "listagem-ticket-nao-testados",
              name: "Tickets não Testados",
              type: "link",
              permission: {
                rotina: 'Ticket',
                item: 'listar'
              }
            },
            {
              state: "alterar-mensagem-revisao",
              name: "Alterar Revisão",
              type: "link",
              permission: {
                rotina: "AlterarRevisao",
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
              state: "filtro-abrir-os-projeto",
              name: "Abrir O.S. do Projeto",
              type: "link",
              permission: {
                rotina: "AbrirOSProjeto",
                item: "inserir",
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
              state: "listagem-fechar-os-projeto",
              name: "Fechar O.S Projeto",
              type: "link",
              permission: {
                rotina: "FecharOSProjeto",
                item: "listar",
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
          state: "relatorios",
          name: "Relatórios",
          type: "link",
          children: [],
          permission: {
            rotina: "",
            item: "",
          },
        },
        {
          state: "apontamento-horas",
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
            },
            {
              state: "listagem-apontamento-falta",
              name: "Apontamentos em Falta",
              type: "link",
              permission: {
                rotina: "ApontamentoDesenvolvimento",
                item: "inserir",
              },
            },
            {
              state: "tela-filtro-apontamento-projeto",
              name: "Apontamento Horas",
              type: "link",
              permission: {
                rotina: "Apontamento",
                item: "listar",
              },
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
    },
    {
      state: "sistema",
      name: "Sistema",
      type: "sub",
      icon: "icofont icofont-world",
      children: [
        {
          state: "versao-sgpsweb",
          name: "Sobre",
          type: "link",
          children: [],
          permission: {
            rotina: "",
            item: "",
          },
        },
        {
          state: "cadastro-parametro",
          name: "Parâmetros",
          type: "link",
          children: [],
          permission: {
            rotina: "Parametro",
            item: "listar",
          },
        },
        // {
        //   state: "log-operacoes",
        //   name: "Log de Operações",
        //   type: "link",
        //   permission: {
        //     rotina: "LogOperacoes",
        //     item: "listar",
        //   },
        // },
        // {
        //   state: "trocar-equipe",
        //   name: "Trocar equipe",
        //   type: "link",
        //   permission: {
        //     rotina: "",
        //     item: "",
        //   },
        // },
      ],
      permission: {
        rotina: "",
        item: "",
      },
    },

  ];

  _tokenCookie: TokenCookieService;
  usuario: Usuario = new Usuario;
  childrens = new Array();
  permissoes = new Array<UsuarioPermissao>();

  _cad = new CardComponent;
  isMobile: any;

  constructor(
    private home: HomeComponent,
    private authService: AuthService,
    private usuarioStorageService: UsuarioStorageService,
    private _cookieService: CookieService,
    private _cardManagerService: CardmanagerService
  ) {
    this._tokenCookie = new TokenCookieService(this._cookieService);
    this.usuario = usuarioStorageService.get();
    this.permissoes = this.usuarioStorageService.get().permissoes;
    this.onResize()
  }
  @HostListener('window:resize', ['$event'])
  onResize() {
    this.isMobile = window.innerWidth < 768;
    this.getPermissao();
  }

  getMenu(): any[] {
    if(this.isMobile){
      return this.MENUITEMCV;
    }
    return this.MENUITEMS;
  }

  getIndexItemMenu(comp: any) {
    if(this.isMobile){
      return this.MENUITEMCV.indexOf(comp);
    }
    return this.MENUITEMS.indexOf(comp);
  }

  open(tab: any, link: boolean = false) {
    if (link) {
      if (tab.state != "ordem-servico" && tab.state != "reabrir-ordem-servico")
        this._cardManagerService.addCard(tab.state);

      switch (tab.state) {
        case 'versao-sistema':
          this.home.versao.open()
          break;
        case 'alterar-ticket':
          this.home.openTicket();
          break;
        case 'ordem-servico':
          this.home.openOrdemServico();
          break;
        case 'ata-alteracao-ticket':
          this.home.ataAlterarTicket.open()
          break;
        case 'ata-retrospectiva':
          this.home.ataRetrospectiva.open()
          break;
        case 'ata-review':
          this.home.ataReview.open()
          break;
        case 'ata-sp1-sp2':
          this.home.ataSP1SP.open()
          break;
        case 'lista-participantes-ata':
          this.home.listaParticipantesAta.open()
          break;
        case 'listar-projetos':
          this.home.listaProjetos.open()
          break;
        case 'novo-apontamento':
          this.home.apontamentoHoras.open()
          break;
        case 'novo-projeto':
          this.home.novoProjeto.open()
          break;
        case 'gerar-plano-projeto':
          this.home.gerarPlanoProjeto.open()
          break;
        case 'compilar-versao-harbour-melhorada':
          this.home.compilarVersaoHarbourMelhoradaComponent.open()
          break;
        case 'release-notes':
          this.home.releaseNotesComponent.open()
          break;
        case 'monitor-operacoes':
          this.home.monitorOperacoes.open()
          break;
        case 'relatorios':
          this.home.relatorioDesenvolvimento.open()
          break;
        case 'listagem-ordem-servico':
          this.home.listagemOrdemServico.open()
          break;
        case 'listar-ticket':
          this.home.listarTicket.open()
          break;
        case 'listagem-apontamento-falta':
          this.home.listarApontamentoFalta.open()
          break;
        case 'versao-sgpsweb':
          this.home.versaoSGPSWeb.open()
          break;
        case 'acao':
          this.home.acao.open()
          break;
        case 'tela-filtro-apontamento-projeto':
          this.home.filtroApontamentoProjeto.open()
          break;
        case 'cadastro-parametro':
          this.home.cadastroParametro.open()
          break;
        case 'filtro-abrir-os-projeto':
          this.home.telaFiltroAbrirOsProjeto.open()
          break;
        case 'alterar-senha':
          this.home.alterarSenha.open()
          break;
        case 'novo-controle-visita':
          this.home.openControleVisita()
          break;
        case 'controle-visitas':
          this.home.controleVisitas.open()
          break;
        case 'modulos-produto':
          this.home.modulosProduto.open()
          break;
        case 'listagem-ticket-nao-testados':
          this.home.listagemTicketNaoTestado.open()
          break;
        case 'alterar-mensagem-revisao':
          this.home.alterarMensagemRevisao.open()
          break;
        case 'relatorios-suporte':
          this.home.relatorioSuporte.open()
          break;
        case 'agendar-tecnico':
          this.home.agendamentoTecnico.open()
          break;
        case 'nova-ordem-servico':
          this.home.novaOrdemServico.open()
          break;
        case 'reabrir-ordem-servico':
          this.home.openReabrirOs()
          break;
        case 'agendamentos-rapidos':
          this.home.agendamentosRapidos.open();
          break;
        case 'novo-usuario':
          this.home.novoUsuario.open();
          break;
        case 'novo-treinamento':
          this.home.novoTreinamento.open();
          break;
        case 'instituicao-treinamento':
          this.home.instituicaoTreinamento.open();
          break;
        case 'pessoas':
          this.home.pessoa.open();
          break;
        case 'listagem-usuario':
          this.home.listagemUsuario.open();
          break;
        case 'listagem-fechar-os-projeto':
          this.home.listagemfecharOsProjeto.open()
          break;
        case 'listagem-acessos-rapidos':
          this.home.listagemAcessosRapidos.open();
          break;
        case 'listagem-treinamento':
          this.home.listagemTreinamento.open();
          break;
        default:
          break;
      }
    }
  }

  async getPermissao() {
    const MENUITEMSPermissao: any[] = this.isMobile ? JSON.parse(JSON.stringify(this.MENUITEMCV)): JSON.parse(JSON.stringify(this.MENUITEMS));

    MENUITEMSPermissao.forEach((menu, i) => {
      if (menu.children.length > 0) {
        menu.children = menu.children.filter((submenu: any) => {
          if (submenu.children.length > 0) {
            submenu.children = submenu.children.filter((subsubmenu: any) => {
              return this.validaMenu(subsubmenu.permission.rotina, subsubmenu.permission.item);
            });
          }
          return this.validaMenu(submenu.permission.rotina, submenu.permission.item);
        });
      }

      if (!this.validaMenu(menu.permission.rotina, menu.permission.item)) {
        MENUITEMSPermissao.splice(i, 1);
      }

      if (MENUITEMSPermissao[i].children.lenght == 0) {
        MENUITEMSPermissao[i].children.splice(i, 1);
      }
    });
    this.MENU = MENUITEMSPermissao
  }

  validaMenu(rotina: string, item: string) {
    let permissao;
    if (rotina === "") {
      return true;
    }
    permissao = this.permissoes.find(p => p.permissao.rotina === rotina);
    switch (item) {
      case 'inserir':
        return permissao?.inserir == "S";
      case 'alterar':
        return permissao?.alterar == "S";
      case 'listar':
        return permissao?.listar == "S";
      default:
        return false;
    }
  }

  logOff() {
    this.authService.logOff()
  }
}
