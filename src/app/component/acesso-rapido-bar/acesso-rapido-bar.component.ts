import { Component, OnInit, Renderer2 } from "@angular/core";
import { Router } from "@angular/router";
import { TokenCookieService } from "src/app/cookie/token-cookie.service";
import { UsuarioAcessoRapido } from "src/app/model/web/usuario-acesso-rapido";
import { UsuarioPermissao } from "src/app/model/web/usuario-permissao";
import { ParametroStorageService } from "src/app/storage/web/parametro-storage.service";
import { UsuarioStorageService } from "src/app/storage/web/usuario-storage.service";
import { environment } from "src/environments/environment";
import { HomeComponent } from "../home/home.component";
import { AlturaAtalho } from "src/app/service/util/altura-atalho";

interface AcessoRapido{
    icon: string;
    url: string;
    name: string;
}

@Component({
    selector: 'app-acesso-rapido-bar',
    templateUrl: './acesso-rapido-bar.component.html',
    styleUrls: ['./acesso-rapido-bar.component.scss']
})
export class AcessoRapidoBarComponent implements OnInit{
    acessosRapidos:AcessoRapido[] = [];

    constructor(
        private _usuarioStorage: UsuarioStorageService,
        private _tokenCookie: TokenCookieService,
        private _parametroStorage: ParametroStorageService,
        private _router: Router,
        private _home: HomeComponent,
        private _alturaAtalho: AlturaAtalho
    ){}
    
    ngOnInit(){
        this.atualizarAcessoRapidos();
    }

    incluirAcessoRapidoListar(usuarioAcessoRapido:UsuarioAcessoRapido, icone:string, url:string, nome:string){
        if(usuarioAcessoRapido.acessoRapidoListar == 'S'){
            let acessoRapido: AcessoRapido = {
                icon: icone,
                url: url,
                name: nome
            };
            this.acessosRapidos.push(acessoRapido);            
        }
    }

    incluirAcessoRapidoCadastrar(usuarioAcessoRapido:UsuarioAcessoRapido, icone:string, url:string, nome:string){
        if(usuarioAcessoRapido.acessoRapidoCadastrar == 'S'){
            let acessoRapido: AcessoRapido = {
                icon: icone,
                url: url,
                name: nome
            };
            this.acessosRapidos.push(acessoRapido);
        }
    }

    abrirTela(tela: any ){
        if(tela == "ordemServico"){
            this._home.openOrdemServico();
            return;
        }
        if(tela == "ticket"){
            this._home.openTicket();
            return;
        }    
        if (tela == "ReabrirOrdemServico") {
            this._home.openReabrirOs()
        }
        // @ts-ignore  
        this._home[tela].open();
    }

    atualizarAcessoRapidos(){
        let usuario:UsuarioPermissao[] = this._usuarioStorage.get().permissoes;

        usuario.forEach(permissoes => {
            let rotina = permissoes.permissao.rotina;
            let usuarioAcessoRapido:UsuarioAcessoRapido = permissoes.usuarioAcessoRapido;
            let imgPath: string = `${environment.pathImg}acessosRapidos/`;
            
            switch (rotina) {
                //Acessos Rapidos Aba Geral
                case "Usuario":
                    this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}usuario.png`, "listagemUsuario", "Listagem de Usuário");
                    break;
                // case "AnotacoesDeUsuario":
                //     this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}anotacoesDeUsuario.png`,"/geral/usuarios/anotacoes-usuario","Anotações do Usuário");
                //     break;
                // case "Treinamento":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}treinamento.png`,"/home","Treinamentos"); //não implementado no angular
                //     break;
                // case "CadastroCliente":
                //     this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}cadastroCliente.png`,"/geral/clientes/cliente","Cadastro de Cliente");
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}listagemCliente.png`,"/geral/clientes/listagem-cliente","Listagem de Clientes");
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}detalheCliente.png`,"/home","Detalhes do Cliente"); //não implementado no angular
                //     break;
                // case "Chat":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}chat.png`,"/home","Chat Geral"); //não implementado no angular
                //     break;
                // case "EstacaoTrabalho":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}estacao.png`,"/geral/cadastro-tabela/estacao-trabalho","Estação");
                //     break;
                // case "Departamento":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}tipoDepartamento.png`,"/geral/cadastro-tabela/departamento","Departamento");
                //     break;
                // case "Funcao":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}parametro.png`,"/geral/cadastro-tabela/feriado","Função");
                //     break;
                // case "Feriado":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}feriado.png`,"/geral/cadastro-tabela/funcao","Feriado");
                //     break;
                case "Pessoa":
                    this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}pessoa.png`,"pessoa","Pessoa");
                    break;
                // case "Ramal":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}ramal.png`,"/home","Ramal"); //não implementado no angular
                //     break;
                // case "cadastroTelefonesParceiros":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}telefoneParceiros.png`,"/geral/cadastro-tabela/telefones-distribuidores","Telefones Parceiros");
                //     break;
                //Acessos Rapidos Aba OrdemServico
                case "OrdemDeServico":
                    this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}listagemOs.png`,"listagemOrdemServico","List. Ord. de Serv.");
                    this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}os.png`,"ordemServico","Ord. de Serv.");
                    break;
                case "ReabrirOrdemDeServico":
                    this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}reaberturaOs.png`,"ReabrirOrdemServico","Reabrir O.S.");
                    break;
                // case "ChecklistSuporte":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}checklist.png`,"/home","Checklist Suporte"); //não implementado no angular
                //     break;
                // case "ImpressaoResumoOS":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}impressaoResumoOS.png`,"/home","Impressão Resumo O.S."); //não implementado no angular
                //     break;
                case "ModuloProduto":
                    this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}moduloProduto.png`,"modulosProduto","Módulos de Prod.");
                    break;
                // case "Produto":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}produto.png`,"/ordem-servico/cadastro-tabelas/produto","Produtos");
                //     break;
                //Acessos Rapidos Aba Comercial
                // case "Agendamento":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}agendamento.png`,"/home","Agendamento"); //não implementado no angular
                //     break;
                // case "Prospeccao":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}prospeccao.png`,"/comercial/prospeccao/listagem-prospeccao","Prospecção");
                //     break;
                // case "PesquisaLista":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}pesquisa.png`,"/comercial/controle-pesquisa/lista-pesquisa","Lista Pesquisas");
                //     break;
                // case "Status":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}status.png`,"/home","Status"); //não implementado no angular
                //     break;
                //Acessos Rapidos Aba Suporte
                case "AgendamentoDeTecnico":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}agendamentoTecnico.png`,"/home","Listagem Agen. Técnico"); //não implementado no angular
                //     this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}agendamentoTecnicoMultiplo.png`,"/suporte/agendamento/agendamento-multiplo","Agen. Múltiplo");
                    this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}novoAgendamentoTecnico.png`,"agendamentoTecnico","Agen. Técnico");
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}monitorAgendamentoUsuario.png`,"/home","Mon. Agendamentos Usuário"); //não implementado no angular
                    break;
                // case "MonitorDeAgendamento":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}monitorAgendamento.png`,"/suporte/agendamento/monitor-agendamento","Mon. Agendamentos");
                //     break;
                // case "AgendamentoDePlantao":
                //     this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}agendamentoPlantao.png`,"/home","Agen. Plantão"); //não implementado no angular
                //     break;
                // case "AgendamentoPlanejado":
                //     this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}congelarAgendamento.png`,"/home","Cong. Agend. Planej."); //não implementado no angular
                //     break;
                // case "ProblemaSolucao":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}problemaSolucao.png`,"/home","Problemas e Soluções"); //não implementado no angular
                //     break;
                case "ControleDeVisita":
                    this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}controleVisita.png`,"controleVisitas","Controle visitas");
                    break;
                case "MonitorDeOperacoes":
                    this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}monitor.png`,"monitorOperacoes","Mon. Operações");
                    break;
                // case "MonitorDeOperacoesTV":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}monitorTv.png`,"/home","Mon. Oper. TV"); //não implementado no angular
                //     break;
                // case "MonitorDeOperacoesQualidade":
                //     // this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}.png`,"/home","MonitorDeOperacoesQualidade"); //estava sem definições no flex...
                //     break;
                // case "OrdemDeServicoPrevisao":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}osPrevisao.png`,"/home","Previsão de O.S."); //não implementado no angular
                //     break;
                // case "EspecialidadeTecnico":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}especialidadeTecnico.png`,"/home","Especialidade Técnico"); //não implementado no angular
                //     break;
                // case "AtividadeGeral":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}tipoAgendamento.png`,"/home","Tp Agend. Técn."); //não implementado no angular
                //     break;
                // case "CadastroChecklistProduto":
                //     this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}checklistProduto.png`,"/home","Checklist de Produto"); //não implementado no angular
                //     break;
                // case "ControleImplantacao":
                //     this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}listagemImplantacao.png`,"/suporte/implantacao/listagem-implantacoes","Listagem de Implantação");
                //     break;
                //Acessos Rapidos Aba Desenvolvimento
                case "Ticket":
                    this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}ticket.png`,"ticket","Ticket");
                    this.incluirAcessoRapidoListar(usuarioAcessoRapido, `${imgPath}ticketLista.png`,"listarTicket","acessoRapidoTicketListar"); //estava sem definição no flex...
                    break;
                case "ApontamentoDesenvolvimento":
                    this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}apontamento.png`,"apontamentoHoras","Apontamento Desenvolvimento");
                    break;
                // case "ApontamentoHorasQualidade":
                //     this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}apontamento.png`,"/qualidade/apontamento-horas-qualidade/novo-apontamento","Apontamento Qualidade");
                //     break;
                case "Parametro":
                    this.incluirAcessoRapidoCadastrar(usuarioAcessoRapido, `${imgPath}parametro.png`,"cadastroParametro","Parâmetro"); //não implementado no angular
                    break;
                default:
                    break;
            }

        });   
        this._alturaAtalho.alturaAtalho = false
        if(this.acessosRapidos.length > 0){
            this._alturaAtalho.alturaAtalho = true
            return
        }      
    }

    onLogout() {
        this._tokenCookie.delete();
        this._usuarioStorage.delete();
        this._parametroStorage.delete();
        this._router.navigate(['']);
    }
}