import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { HomeComponent } from 'src/app/component/home/home.component';
import { ArquivoConst } from 'src/app/const/arquivo-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { Ticket } from 'src/app/model/trac/ticket';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { ProatpService } from 'src/app/service/sgps/proatp.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { ReleaseNotesService } from 'src/app/service/web/release-notes-service.service';
import { TracService } from 'src/app/service/web/trac.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-release-notes',
  templateUrl: './release-notes.component.html',
  styleUrls: ['./release-notes.component.scss']
})
export class ReleaseNotesComponent {
  selected: any[] = [];

  showAlterarTicket: boolean = false;
  showReleaseNotes: boolean = true;


  EMAIL_GRUPO: string = "grupo@sgsistemas.com.br";
  CAMINHO_SCRIPT_DOWNLOAD: string = "../utils/";
  MENSAGEM_MELHORIAS_E_CORRECOES: string = "Efetuado melhorias e pequenas correções";

  isProjeto: boolean = false;
  isLoading: boolean = false;
  visible: boolean = false;

  valorFiltroEquipe: string = '';
  opcoesFiltroEquipe:any[] = [];
  cmbEquipe:any[] = [];
  listaUsuarios:any[] = [];

  valorFiltroOpcao: string = '';
  opcoesFiltroOpcao:Option[] = [
    new Option("Produto", FiltroConst.TIPO_PRODUTO),
    new Option("Projeto", FiltroConst.TIPO_PROJETO),
  ];

  opcoesFiltroProdutoProjeto: any[] = [];

  valorFiltroTipo: number = 0;
  opcoesFiltroTipo:Option[] = [
    new Option("Alterações", "1"),
    new Option("Bugs", "2"),
  ];

  valorFiltroVersaoDe: string = '';
  valorFiltroVersaoAte: string = '';
  opcoesFiltroVersoes:any[] = [];

  valorFiltro = new Array();
  listaParticipantesSelecionados: any[] = [];
  listaParticipantes: any[] = [];
  colunasParticipantes: any[] = [];
  listaNotesSelecionados: any[] = [];
  listaNotes: any[] = [];
  colunasNotes: any[] = [];
  ckMarcarTodos: boolean = true;
  ckExibirHTML: boolean = false;
  permiteExportar: boolean = false;
  taReleaseNotes: string = '';
  cardName: string = "release-notes"

  constructor(private _notificationService: NotificationService,
              private _equipeService: EquipeService,
              private _milestoneService: TracService,
              private _produtoService: ProatpService,
              private _usuarioService: UsuarioService,
              private _releaseNotes: ReleaseNotesService,
              private _alert: AlertService,
              private _router: Router,
              private _homeComponent: HomeComponent,
              private _cardManagerService: CardmanagerService) {}

  open(){
    this.listarEquipes();
    this.listarVersao();
    this.listarProdutos();
    this.visible = true;
  }

  filtrarPor(resultadoFiltroOpcao: string){
    if(resultadoFiltroOpcao == FiltroConst.TIPO_PRODUTO){
      this.isProjeto = false;
      this.listarProdutos();
    }else{
      this.isProjeto = true;
      this.listarProjetos();
    }
  }

  async listarProdutos():Promise<any>{
    this.opcoesFiltroProdutoProjeto = []
    try{
      let res = await this._produtoService.listar([]);
      if(AmfUtil.validarResponse(res)){
        return res.data.body.map(
          (produto: any) => {
            this.opcoesFiltroProdutoProjeto.push({'texto': produto.descricao, 'selected': false});
            this.opcoesFiltroProdutoProjeto = [... this.opcoesFiltroProdutoProjeto];
          }
        );
      }
    }catch(e: any){
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      console.error('ReleaseNotes.listarProdutos', e);
    }
  }

  async listarProjetos():Promise<any>{
    this.opcoesFiltroProdutoProjeto = []
    try{
      let res = await this._milestoneService.listarMilestone([]);
      if(AmfUtil.validarResponse(res)){
        return res.data.body.map(
          (projeto: any) => {
            this.opcoesFiltroProdutoProjeto.push({'texto': projeto.name, 'selected': false});
            this.opcoesFiltroProdutoProjeto = [... this.opcoesFiltroProdutoProjeto];
          }
        );
      }
    }catch(e: any){
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      console.error('ReleaseNotes.listarProjetos', e);
    }
  }

  async listarVersao():Promise<any>{
    this.opcoesFiltroVersoes = [];
    try{
      let res = await this._milestoneService.listarVersionTrac();
      if(AmfUtil.validarResponse(res)){
        return res.data.body.map(
          (versao: any) => {
            this.opcoesFiltroVersoes.push(new Option(versao.name, versao.name));
            this.opcoesFiltroVersoes = [... this.opcoesFiltroVersoes];
          }
        );
      }
    }catch(e: any){
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      console.error('ReleaseNotes.listarVersao', e);
    }
  }

  async listar():Promise<any>{
    let filtros: Filtro[] = [];
    this.isLoading = true;
    this.valorFiltro = new Array();

    this.opcoesFiltroProdutoProjeto.forEach((opcoes: any) => {
      if(opcoes.selected){
        this.valorFiltro.push(opcoes.texto)
      }
    });

    if(this.valorFiltroOpcao == ""){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "É obrigatorio selecionar um filtro");
      return;
    }else{
      if(this.valorFiltro.length <= 0 && this.valorFiltroVersaoDe == '' && this.valorFiltroVersaoAte == ''){
        this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "É obrigatorio ter pelo menos um filtro para listar");
        return;
      }
    }
    if(this.valorFiltroVersaoDe != '' && this.valorFiltroVersaoAte != ''){
      let versaoDe: Number = Number(DateField.dataAno2Digitos(this.valorFiltroVersaoDe));
      let versaoAte: Number = Number(DateField.dataAno2Digitos(this.valorFiltroVersaoAte));
      if(versaoDe > versaoAte){
        this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "A versão final deve ser maior que a inicial");
        this.isLoading = false
        return;
      }
    }
    if(this.valorFiltroVersaoDe != ""){
      filtros.push(new Filtro(FiltroConst.RELEASE_NOTES_VERSAO_DE, this.valorFiltroVersaoDe));
    }
    if(this.valorFiltroVersaoAte != ""){
      filtros.push(new Filtro(FiltroConst.RELEASE_NOTES_VERSAO_ATE, this.valorFiltroVersaoAte));
    }
    if(this.valorFiltro.length > 0){
      let valores: string = "";
      this.valorFiltro.forEach(produto => {
        if(valores == ''){
          valores = produto;
        }else{
          valores += "," + produto;
        }
      });
      this.valorFiltroOpcao == FiltroConst.TIPO_PRODUTO ? filtros.push(new Filtro(FiltroConst.RELEASE_NOTES_PRODUTO, valores)) : filtros.push(new Filtro(FiltroConst.RELEASE_NOTES_MILESTONE, valores));
    }

    if(this.ckExibirHTML){
      try{
        let res = await this._releaseNotes.listar(filtros);
        if(AmfUtil.validarResponse(res)){
          this.onResultLista(res);
        }
        this.isLoading = false;
      }catch(e: any){
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        console.error('ReleaseNotes.listar', e);
        this.isLoading = false;
      }
    }else{
      if(this.valorFiltroTipo == 1){
        try{
          let res = await this._releaseNotes.listarParaGridAlteracao(filtros);
          if(AmfUtil.validarResponse(res)){
            this.onResultListarGrid(res);
          }
        }catch(e: any){
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
          console.error('ReleaseNotes.listar', e);
          this.isLoading = false;
        }
      }else{
        try{
          let res = await this._releaseNotes.listarParaGridBugs(filtros);
          if(AmfUtil.validarResponse(res)){
            this.onResultListarGrid(res);
          }
        }catch(e: any){
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
          console.error('ReleaseNotes.listar', e);
          this.isLoading = false;
        }
      }
    }
  }

  onResultListarGrid(resposta: any){
    let resultado: any[] = [];
    let totalTickets: any[] = [];
    let produtosTicket: any[] = [];
    let proximoTicket: Ticket = new Ticket();
    let versoes: any[] = [];
    let index: number = 1;

    // this.ngbTab.select('notes');
    this.listaNotes = [];
    this.listaNotesSelecionados = [];
    this.permiteExportar = false;
    if(resposta.data.body.length > 0){
      totalTickets = resposta.data.body;

      totalTickets.forEach(ticket => {
        if(!versoes.includes(ticket.version)){
          versoes.push(ticket.version);
        }
        resultado.push(ticket);
        proximoTicket = (index < totalTickets.length) ? totalTickets[index] : proximoTicket;
        if(ticket.version != proximoTicket.version || ticket.produto != proximoTicket.produto || index == totalTickets.length){
          let melhoriasECorrecoes: Ticket = new Ticket();
          melhoriasECorrecoes.check = true;
          melhoriasECorrecoes.id = 0;
          melhoriasECorrecoes.releaseNotes = this.MENSAGEM_MELHORIAS_E_CORRECOES;
          melhoriasECorrecoes.version = ticket.version;
          melhoriasECorrecoes.produto = ticket.produto;
          melhoriasECorrecoes.anexo = [];
          resultado.push(melhoriasECorrecoes);
          produtosTicket.push(ticket.produto);
        }
        index += 1;
      });
    }
      this.adicionarPequenasCorrecoesEmelhorias(produtosTicket, this.opcoesFiltroVersoes).forEach(ticket => {
        resultado.push(ticket);
      });
      this.listaNotes = [... resultado];
      this.listaNotes.forEach(ticket => {
        if(ticket.check == true){
          this.listaNotesSelecionados.push(ticket);
        }
      });
      if(this.listaNotes.length > 0){
        this.permiteExportar = true;
      }

      this.isLoading = false;
  }

  onResultLista(resposta: any):void{
    // this.ngbTab.select('notes');
    this.taReleaseNotes = resposta.data.body;
    this.isLoading = false;
  }

  adicionarPequenasCorrecoesEmelhorias(produtosTicket: any[], versoes: any[]){
    let resultado: any[] = [];
    let produtosSelecionados: string[] = this.valorFiltro;
    let versaoSelecionada: any[] = [];

    let versaoDe = DateField.dateFormat("YYYY-MM-DD",this.valorFiltroVersaoDe).replace(/-/g,"");
    let versaoAte = "";
    let versaoAtual: number = 0;

    if(this.valorFiltroVersaoAte != ""){
      versaoAte = DateField.dateFormat("YYYY-MM-DD",this.valorFiltroVersaoAte).replace(/-/g,"");

      versoes = versoes.filter(v => v.value.length == 8 );

      versoes.forEach(v => {
        versaoAtual = Number(DateField.dateFormat("YYYY-MM-DD",v.value).replace(/-/g,""));
        if((versaoAtual >= Number(versaoDe) && versaoAtual <= Number(versaoAte))){
          versaoSelecionada.push(v.value);
        }
      })

    }

    produtosSelecionados.forEach(produtoSelecionado => {
      versaoSelecionada.forEach(versao => {
        if(produtosTicket.indexOf(produtoSelecionado) == -1){
          let melhoriasECorrecoesSemRelease: Ticket = new Ticket();
          melhoriasECorrecoesSemRelease.check = true;
          melhoriasECorrecoesSemRelease.id = 0;
          melhoriasECorrecoesSemRelease.releaseNotes = this.MENSAGEM_MELHORIAS_E_CORRECOES;
          melhoriasECorrecoesSemRelease.version = versao;
          melhoriasECorrecoesSemRelease.produto = produtoSelecionado;
          melhoriasECorrecoesSemRelease.anexo = [];
          resultado.push(melhoriasECorrecoesSemRelease);
        }
      });
    });

    return resultado;
  }

  async listarEquipes():Promise<any>{
    try {
      let res = await this._equipeService.listar([]);
      if (AmfUtil.validarResponse(res)) {
        this.cmbEquipe = res.data.body.map(
          (equipe: any) => {
            new Object({descricao:equipe.descricao, valor:equipe.id});
          }
        );
        this.opcoesFiltroEquipe = res.data.body.map(
          (equipe: any) => new Option(equipe.descricao, equipe.id)
        );
      }
    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      console.error('ReleaseNotes.listarEquipes', e);
    }
  }

  async listarParticipantes():Promise<any>{
    if(this.valorFiltroEquipe == null || this.valorFiltroEquipe == undefined || this.valorFiltroEquipe == ""){
      return;
    }
    let idEquipe = this.valorFiltroEquipe;
    let filtros:Array<Filtro> = [];
    let filtro: Filtro;

    filtro = new Filtro(FiltroConst.USUARIO_EQUIPE_GERENTE_DIRETOR, idEquipe);
    filtros.push(filtro);
    filtro = new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N");
    filtros.push(filtro);
    filtro = new Filtro(FiltroConst.USUARIO_EMAIL, "@sgsistemas.com.br");
    filtros.push(filtro);

    this.listaParticipantes = [];
    this.listaParticipantesSelecionados = [];

    try{
      let res = await this._usuarioService.listar(filtros);
      if(AmfUtil.validarResponse(res)){
        this.listaUsuarios = res.data.body.map(
          (usuario: Usuario) => {
            this.listaParticipantes.push(new Object({id: usuario.id, nome: usuario.nome, email: usuario.email, marcado: true, equipe: usuario.fkIdEquipePadrao}));
          }
        );
        this.listaParticipantes = [... this.listaParticipantes];
        this.listaParticipantesSelecionados = this.listaParticipantes;
      }
    }catch(e: any){
      console.error('ReleaseNotes.listarParticipantes', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  onMarcarTodosChange():void{
    this.listaParticipantesSelecionados = [];
    this.listaParticipantes.forEach(participante => {
      participante.marcado = this.ckMarcarTodos;
      if(participante.marcado){
        this.listaParticipantesSelecionados.push(participante);
      }
    });
    this.listaParticipantes = [... this.listaParticipantes];
  }

  atualizarParticipantes(participante: any):void {
    if(!participante.marcado){
      participante.marcado = true;
      if(!this.listaParticipantesSelecionados.includes(participante)){
        this.listaParticipantesSelecionados.push(participante);
      }
    }else{
      participante.marcado = false;
      if(this.listaParticipantesSelecionados.includes(participante)){
        let itemRemover = this.listaParticipantesSelecionados.indexOf(participante);
        this.listaParticipantesSelecionados.splice(itemRemover, 1);
      }
    }
  }

  abreTicket(dados: any){
    this._homeComponent.openTicket(dados)
    this.showAlterarTicket = true;
    this.showReleaseNotes = false;
  }

  buscarAnexos(row: Ticket){
    let link: string = environment.urlAnexo + ArquivoConst.DIRETORIO_RELEASE_NOTES_OS_ANEXO + "" + row.id + "/" + row.anexo[0].nome + row.anexo[0].tipo;
    window.open(link, "_blank");
  }

  async exportarReleaseNotes():Promise<any>{
    if(this.permiteExportar){
      this._alert.questionYesNo(NotificationConst.TITLE_ATENCAO,"Deseja realmente exportar Release para site?", async ()=>{
        try{
          let res = await this._releaseNotes.enviaReleaseNotesSiteSG(this.listaNotesSelecionados);
          if(AmfUtil.validarResponse(res)){
            if(res.data.body != ""){
              this._notificationService.success(NotificationConst.TITLE_SUCCESS, res.data.body);
            }
            if(this.valorFiltroOpcao == FiltroConst.TIPO_PRODUTO){
              this.enviarEmailGrupo();
            }
          }
        }catch(e: any){
          console.error('ReleaseNotes.exportarReleaseNotes', e);
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        }
      });
    }
  }

  async enviarEmailGrupo():Promise<any>{
      this._alert.questionYesNo(NotificationConst.TITLE_ATENCAO, `Deseja enviar e-mail para ${this.EMAIL_GRUPO}?`,async ()=>{
      let versaoProduto: any[] = [];
      let produtoNome: any[] = [];
      let tipoEmail = '';

      this.listaNotes.forEach(ticket => {
        if(ticket.check){
          if(!versaoProduto.includes(ticket.version)){
            versaoProduto.push(ticket.version);
          }
          if(!produtoNome.includes(ticket.produto)){
            produtoNome.push(ticket.produto);
          }
        }
      });

      if(produtoNome.length == 1){
        try{
          let res = await this._releaseNotes.enviarEmailGrupo(this.EMAIL_GRUPO, versaoProduto, produtoNome, tipoEmail);
          this.onResultEnviarEmailSite(res);
        }catch(e: any){
          console.error('ReleaseNotes.enviarEmailGrupo', e);
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        }
      }else{
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Somente um produto por vez!");
      }
    });
  }

  onResultEnviarEmailSite(res: any){
    if(AmfUtil.validarResponse(res)){
      if(res.data.body != ''){
        this._notificationService.success(NotificationConst.TITLE_SUCCESS, res.data.body);
      }
      else{
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não houve retorno do envio. Necessário verificar motivo!");
      }
    }
  }

  async enviarEmail():Promise<any>{
    this._alert.questionYesNo(NotificationConst.TITLE_ATENCAO, "Deseja realmente enviar E-mail para os participantes selecionados?", async() => {
      let destinatarios: string[] = []
      let versoes: string[] = []
      let tipoEmail: string = '';

      this.listaParticipantesSelecionados.forEach(participante => {
        if(!destinatarios.includes(participante.email)){
          destinatarios.push(participante.email);
        }
      });

      this.listaNotesSelecionados.forEach(ticket => {
        if(!versoes.includes(ticket.version)){
          versoes.push(ticket.version);
        }
      });

      if(versoes.length > 0 && this.valorFiltro.length > 0){
        if(destinatarios.length > 0){
          if(this.listaNotesSelecionados.length > 0){
            try{
              let res = await this._releaseNotes.enviarEmail(destinatarios, this.valorFiltro, tipoEmail);
              this.onResultEnviarEmail(res);
            }catch(e: any){
              console.error("ReleaseNotes.enviarEmail", e);
              this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
            }
          }else{
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não há ticket selecionado para envio!");
          }
        }else{
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não há nenhum participante selecionado para envio!");
        }
      }else{
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não há tickets com produto ou versão selecionada para envio!");
      }
    })
  }

  onResultEnviarEmail(res: any){
    if(res.data.body != ''){
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, res.data.body);
    }
    else{
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não houve retorno do envio. Necessário verificar motivo!");
    }
  }

  atualizaTicketsSelecionados(ticket: Ticket):void {
    if(!ticket.check){
      ticket.check = true;
      if(!this.listaNotesSelecionados.includes(ticket)){
        this.listaNotesSelecionados.push(ticket);
      }
    }else{
      ticket.check = false;
      if(this.listaNotesSelecionados.includes(ticket)){
        let itemRemover = this.listaNotesSelecionados.indexOf(ticket);
        this.listaNotesSelecionados.splice(itemRemover, 1);
      }
    }
  }

  tipoEmailRelease(){
    this._alert.questionDinamic(NotificationConst.TITLE_ATENCAO, "Qual tipo de e-mail gostaria de ver?", "Site" , "E-mail" , ()=>this.enviarEmailGrupoPrevisualizar("enviarEmailGrupo"), ()=>this.enviarEmailPrevisualizar("enviarEmail"));
  }

  async enviarEmailGrupoPrevisualizar(tipoEmail: string):Promise<any>{
    let versaoProduto: any[] = [];
    let produtoNome: any[] = [];
    let email: string = this.EMAIL_GRUPO;

    this.listaNotesSelecionados.forEach(ticket => {
      if(!versaoProduto.includes(ticket.version)){
        versaoProduto.push(ticket.version);
      }
      if(!produtoNome.includes(ticket.produto)){
        produtoNome.push(ticket.produto);
      }
    });

    if(produtoNome.length > 0 && versaoProduto.length > 0){
      if(produtoNome.length == 1){
        try{
          let res = await this._releaseNotes.enviarEmailGrupo(email, versaoProduto, produtoNome, tipoEmail);
          if(AmfUtil.validarResponse(res)){
            let resposta: string = res.data.body;

            this._alert.questionDinamic("Exemplo de e-mail (não será exportado para site)", resposta,  "Enviar", "Voltar", ()=>this.enviarEmailGrupo(), () => {});
          }
        }catch(e: any){
          console.error("ReleaseNotes.enviarEmailGrupoPrevisualizar", e);
          this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        }
      }else{
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Somente um produto por vez!");
      }
    }else{
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Deve selecionar no mínimo um produto com versão!");
    }
  }

  async enviarEmailPrevisualizar(tipoEmail: string){
    let destinatarios: string[] = [];
    let produtoNome: string[] = [];

    this.listaParticipantesSelecionados.forEach(participante => {
      if(!destinatarios.includes(participante)){
        destinatarios.push(participante);
      }
    });

    this.listaNotesSelecionados.forEach(ticket => {
      if(!produtoNome.includes(ticket.produto)){
        produtoNome.push(ticket.produto);
      }
    });

    if(produtoNome.length > 0 && destinatarios.length > 0){
      try{
        let res = await this._releaseNotes.enviarEmail(destinatarios, produtoNome, tipoEmail);
        if(AmfUtil.validarResponse(res)){
          let resposta: string = res.data.body;
          this._alert.questionDinamic("Exemplo de e-mail (não será exportado para site)", resposta,  "Enviar", "Voltar", ()=>this.enviarEmail(), () => {});
        }
      }catch(e: any){
        console.error("ReleaseNotes.enviarEmailPrevisualizar", e);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      }
    }else{
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Deve selecionar no mínimo um participante e um produto!");
    }
  }

  confirmarCancelar(){
    this._alert.questionYesNo(NotificationConst.TITLE_ATENCAO, "Deseja confirmar a limpeza dos dados?", ()=>{
      window.location.reload();
    })
  }

  closeAlterarTicket(){
    this.showAlterarTicket = false;
    this.showReleaseNotes = true;
  }

  onClose(){
    this.visible = false;
    this._cardManagerService.removeCard(this.cardName)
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
