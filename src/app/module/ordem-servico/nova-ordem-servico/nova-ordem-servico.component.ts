import { ObjetoUtil } from '../../../service/util/objeto-util';
import { MotivoResultadoAlteracaoOS } from '../../../model/web/motivo-resultado-alteracao-os';
import { MotivoResultadoAlteracaoOSService } from '../../../service/web/motivo-resultado-alteracao-os.service';
import { AlertService } from '../../../service/shared/alert.service';
import { UtilitarioService } from '../../../service/web/utilitario.service';
import { Cliente } from '../../../model/sgps/cliente';
import { TicketHistorico } from '../../../model/web/ticket-historico';
import { TicketHistoricoService } from '../../../service/web/ticket-historico.service';
import { FormControl } from '@angular/forms';
import { TabVenService } from '../../../service/sgps/tabven.service';
import { Filtro } from '../../../model/filtro/filtro';
import { FiltroConst } from '../../../const/filtro-const';
import { ClienteService } from '../../../service/web/cliente.service';
import { AmfUtil } from '../../../util/amf-util';
import { OrdemServico } from '../../../model/web/ordem-servico';
import { NotificationService } from '../../../service/shared/notification.service';
import { NotificationConst } from '../../../const/notification-const';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Usuario } from '../../../model/web/usuario';
import { UsuarioStorageService } from '../../../storage/web/usuario-storage.service';
import { FormGroup, Validators } from '@angular/forms';
import { OrdemServicoService } from '../../../service/web/ordem-servico.service';
import { ClienteLigacaoService } from '../../../service/web/cliente-ligacao.service';
import { Option } from '../../../model/shared/option';
import { ListarSGPSService } from '../../../service/sgps/listar-sgps.service';
import { ModalListagemClientePesquisaComponent } from 'src/app/component/modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';
import { HomeComponent } from 'src/app/component/home/home.component';
import { TipoAtendimento } from 'src/app/const/tipo-atendimento';
import { AlertConst } from 'src/app/const/alert-const';
import { DateField } from 'src/app/util/date-field-util';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { UsuarioAcaoConst } from 'src/app/const/usuario-acao-const';
import { UsuarioAcaoStorageService } from 'src/app/storage/web/usuario-acao-storage.service';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';
import { Suptec } from 'src/app/model/sgps/suptec';
import { Protec } from 'src/app/model/sgps/protec';
import { ClienteLigacao } from 'src/app/model/web/cliente-ligacao';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { UsuarioFiltroService } from 'src/app/service/web/usuario-filtro.service';
import { ModalidadeAtendimentoService } from 'src/app/service/sgps/modalidade-atendimento.service';
import { ModalidadeAtendimento } from 'src/app/model/sgps/modalidade-atendimento';
import { Parametro } from 'src/app/model/web/parametro';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { ParametroConst } from 'src/app/const/parametro-const';
import { AgendamentoGeralSuporteService } from 'src/app/service/web/agendamento-geral-suporte.service';
import { AtividadeGeral } from 'src/app/model/web/atividade-geral';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { NotificacaoGlobo } from 'src/app/model/web/notificacao-globo';
import { NotificacaoGloboService } from 'src/app/service/web/notificacao-globo.service';

@Component({
    selector: 'app-nova-ordem-servico',
    templateUrl: './nova-ordem-servico.component.html',
    styleUrls: ['./nova-ordem-servico.component.scss']
})

export class NovaOrdemServicoComponent {

    @ViewChild('modalListagem') modalListagem!: ModalListagemClientePesquisaComponent;

    _cliente: Cliente = new Cliente();
    formulario!: FormGroup;
    _usuario = new Usuario;
    _usuarioAcao: UsuarioAcao[] = [];
    dataAtual = new Date();
    cliente: Cliente = new Cliente();
    clienteLigacaoClicado: ClienteLigacao | null = null;
    _parametro: Parametro[] = [];
    ordemServico: OrdemServico = new OrdemServico();
    suptec: Suptec = new Suptec();
    protec: Protec = new Protec();
    motivoResultadoAlteracaoOS : MotivoResultadoAlteracaoOS = new MotivoResultadoAlteracaoOS();
    notificacaoGlobo : NotificacaoGlobo = new NotificacaoGlobo();

    cmbCategoria = new Array();
    modalidadeAtendimento = new Array();
    cmbTecnico = new Array();
    gdDados = new Array();
    
    tipoDeAtendimento = [
        { value: "nenhum", label: "Nenhum" },
        { value: "telefone", label: "Telefone" },
        { value: "webChat", label: "WebChat" },
        { value: "suporteRemoto", label: "Suporte Remoto" },
        { value: "retorno", label: "Retorno" },
        { value: "retornoProgramado", label: "Retorno Programado" },
        { value: "whatsapp", label: "Whatsapp" },

    ];
    
    titulo: string = "";
    txtClientePendencia: string = "";
    btnOrdemdeServicoLabel: string = "";
    txtCodTecnicoUltimoAtendimento: string = "";
    txtTecnicoUltimoAtendimento: string = "";
    txtTipoAtendimentoUltimoAtendimento: string = "";
    lblDataUltimoAtendimento: string = "";
    lblHoraUltimoAtendimento: string = "";
    btnMostraOcultaListagem: string = "";
    cmbTecnicoModel: string = "";
    horaFimAtualServidor: string = "";
    lnkBtnTicketText: string = "";

    visible: boolean = false;
    permiteListarClienteLigacao: boolean = false;
    isMonitorOperacoes: boolean = false;
    hbxObsDadosRetorno: boolean = false;
    lblTecnicoAgendamentoExterno: boolean = false;
    lblTecnicoAgendamentoAusente: boolean = false;
    lblTecnicoAgendamentoInterno: boolean = false;
    lblTecnicoAgendamentoDisponivel: boolean = false;
    lblClienteInativo: boolean = false;
    labelUltimoAtendimento: boolean = false;
    camposUltimoAtendimento: boolean = false;
    mensagemUltimoAtendimento: boolean = false;
    btnOrdemdeServico: boolean = false;
    hbLigacaoCliente: boolean = false;
    lnkBtnTicket: boolean = false;
    btnSalvar: boolean = false;
    hbxMotivoAlteracao: boolean = false;
    hbxResultadoAlteracao: boolean = false;

    codigoUltimaOSAberta: number = 0;

    timerAtualizarListagem: any;
    
    //parametros
    tempoAtualizacaoListagemTelefone: string = "";
    idAgendamentoAtendimento: string = "";
    idAgendamentoPlantao: string = "";

    constructor(private _notificationService: NotificationService,
        private _notificacaoGloboService: NotificacaoGloboService,
        private _usuarioStorage: UsuarioStorageService,
        private _ordemServicoService: OrdemServicoService,
        private _clienteLigacaoService: ClienteLigacaoService,
        private _clienteService: ClienteService,
        private _tabVenService: TabVenService,
        private _listarCategorias: ListarSGPSService,
        private _ticketHistoricoService: TicketHistoricoService,
        private _utilitarioService: UtilitarioService,
        private _alertService: AlertService,
        private _motivoResultadoAlteracaoOSService: MotivoResultadoAlteracaoOSService,
        private _homeComponent: HomeComponent,
        private _usuarioAcaoStorageService: UsuarioAcaoStorageService,
        private _usuarioFiltroService: UsuarioFiltroService,
        private _modalidadeAtendimentoService: ModalidadeAtendimentoService,
        private _parametroStorageService: ParametroStorageService,
        private _agendamentoGeralSuporteService: AgendamentoGeralSuporteService) {
        this.formularioBuilder();
        this._usuario = Object.assign(new Usuario(), this._usuarioStorage.get());
        this._usuarioAcao = Object.assign(new Array(), this._usuarioAcaoStorageService.get());
        this._parametro = Object.assign(new Parametro(), this._parametroStorageService.get());
    }

    async open() {
        this.titulo = "Nova Ordem de Serviço";
        this.visible = true;

        this._usuario.permissoes.forEach(usuarioPermissao => {
            if (usuarioPermissao.permissao.rotina == "clienteLigacao") {
              if (usuarioPermissao.listar == "S") {
                this.permiteListarClienteLigacao = false;
              } else {
                this.permiteListarClienteLigacao = true;
              }
              return
            }
          });

        
        this.listarModalidadeAtendimentoCliente();
        this.listarAgregado();

        if( this.isMonitorOperacoes ) {
            this.formulario.controls['cmbTipoAtendimento'].setValue(TipoAtendimento.VALOR_TELEFONE);
        } else {
            if( this._usuario.filtros != null && this._usuario.filtros.length > 0 ) {
                this._usuario.filtros.forEach(usuarioFiltro => {
                    if( usuarioFiltro.nomeTela == UsuarioFiltro.TELA_CADASTRO_ORDEM_SERVICO ) {
                        if( usuarioFiltro.nomeFiltro == UsuarioFiltro.TIPO_DE_ATENDIMENTO ) {
                            this.formulario.controls['cmbTipoAtendimento'].setValue(usuarioFiltro.valorFiltro);
                        }
                    }
                });
            }
            
        }

        this.tecnico();
        this.verificaTipoAtendimento();

        if(this.cliente) {
            this.listaInformacao(this.cliente);
            this.verificarModalidadeAtendimento();
        }

        let parametro = this._parametro.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_ATUALIZACAO_LISTAGEM_TELEFONE) || new Parametro;
        this.tempoAtualizacaoListagemTelefone = parametro.valorParametro;

        if(this.permiteListarClienteLigacao){
            if ( this.tempoAtualizacaoListagemTelefone == "0") {
                this.permiteListarClienteLigacao = false;
                this._alertService.message("Parâmetro não definido!", "O parâmetro de Tempo para atualizar listagem de telefones não foi definido!");
            } else {
                this.iniciarIterval();                
                this.ocultarVisualizarLigacaoCliente();
            }
        }
    }

    private async salvar(){

        this.formulario.controls['txtNome'].markAsTouched();
        if(this.formulario.controls['cmbTipoAtendimento'].value){
            this.ordemServico.tipoAtendimento = this.formulario.controls['cmbTipoAtendimento'].value;
        }else{
            this.ordemServico.tipoAtendimento = TipoAtendimento.VALOR_NENHUM;
        }

        if(!this.validarCampo()){
            return;
        }

        if( this.ordemServico.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
            if(!this.formulario.controls['dtDataRetorno'].value) {
                this._notificationService.error(AlertConst.TITLE_DEFAULT, "Existem campos inválidos!")
                this.formulario.controls['dtDataRetorno'].markAsTouched()
                return;
            } else if(!this.formulario.controls['txtHorarioRetorno'].value) {
                this._notificationService.error(AlertConst.TITLE_DEFAULT, "Existem campos inválidos!")
                this.formulario.controls['txtHorarioRetorno'].markAsTouched()
                return;
            } 
        }

        let dataRetorno: Date;
        let dataHoje: Date;
        dataRetorno = new Date(this.formulario.controls['dtDataRetorno'].value);
        dataHoje = this.dataAtual;
        if( dataRetorno <= dataHoje) {
            this._notificationService.error(AlertConst.TITLE_DEFAULT, "Digite um horário de retorno posterior ao atual.");
            this.formulario.controls['dtDataRetorno'].markAsTouched()
            return;
        }

        this.formulario.controls['cmbTecnico'].markAsTouched()

        if(!FunctionsUtil.verificarAcaoUsuarioComplemento(this.formulario.controls['cmbTecnico'].value, UsuarioAcaoConst.USUARIO_PASSAR_OS, this._usuario, this._usuarioAcao)){
            this._notificationService.error(AlertConst.TITLE_DEFAULT, "Sem permissão de transferir O.S para usuario");
            return;
        }

        if ( this.cliente == null || this.formulario.controls['txtCodigoClienteCadCli'].value != this.cliente.cadcli.codcli10.toString() ) {
            this._notificationService.error(AlertConst.TITLE_DEFAULT, "O cliente digitado no campo Cód. Cadcli é diferente do cliente carregado. Faça a pesquisa novamente!");
            return;
        }

        this.btnSalvar = false;        
        this.suptec.codcli = Number( this.formulario.controls['txtCodigoClienteCadCli'].value );
        this.suptec.contato = this.formulario.controls['txtContato'].value;
        this.suptec.usuaber = this._usuario.login.toUpperCase().substring( 0, 10 );
        
        if (this.formulario.controls['chkOSReclamacao'].value) {
            this.suptec.codcat = 6;
        }
        
        if ( this.formulario.controls['cmbCategoria'].value ) {
            this.suptec.codcat = Number( this.formulario.controls['cmbCategoria'].value  );
        }
        
        this.protec.tecnico = Number( this.formulario.controls['cmbTecnico'].value );
        
        
        if( this.ordemServico.tipoAtendimento == TipoAtendimento.VALOR_RETORNO || this.ordemServico.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO ) {
            this.suptec.codsitant = 9;
        } else {
            this.suptec.codsitant = 0;
        }
        
        if( this.hbxMotivoAlteracao ){
            
            if ( !this.formulario.controls['txtAlteracao'].value ) {
                this._alertService.message(AlertConst.TITLE_WARNING, "Motivo da Alteração é obrigatório para essa categoria")
                this.formulario.controls['txtAlteracao'].markAsTouched();
                return;
            } else {
                this.motivoResultadoAlteracaoOS.motivo = this.formulario.controls['txtAlteracao'].value;
            }
            
            if ( !this.formulario.controls['txtResultado'].value ) {
                this._alertService.message(AlertConst.TITLE_WARNING, "Resultado da Alteração é obrigatório para essa categoria")
                this.formulario.controls['txtResultado'].markAsTouched();
                return;
            } else {
                this.motivoResultadoAlteracaoOS.resultado = this.formulario.controls['txtResultado'].value;
            }
        }
        
        this.suptec.descricao1 = this.formulario.controls['txtDescricao'].value;
        this.ordemServico.suptec = this.suptec;
        this.ordemServico.protec = this.protec;
        this.ordemServico.usuarioLogado = this._usuario.id;
        this.ordemServico.contatoParceiro = this.formulario.controls['ckParceiro'].value ?? "N";
        this.ordemServico.ultimoHistorico.dataRetornoProgramado = this.formulario.controls['dtDataRetorno'].value;
        this.ordemServico.ultimoHistorico.horaRetornoProgramado = this.formulario.controls['txtHorarioRetorno'].value + ":00";
        this.ordemServico.ultimoHistorico.observacao = this.formulario.controls['txtObservacao'].value;
        this.ordemServico.salvoAutomatico = " TELA DE CADASTRO ";

        try {
            let res: any;
            if(this.clienteLigacaoClicado){
                res = await this._ordemServicoService.salvarComTelefone(this.ordemServico, this.clienteLigacaoClicado)
                return;
            }
            res = await this._ordemServicoService.salvar(this.ordemServico)

            this.onResultSalvar(res)

        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    private async onResultSalvar(res: any){
        this.clienteLigacaoClicado = null;
        await this.salvarFiltro();

        // if( telaAnterior != null ) {
        //     this.fechar();
            
        //     if( telaAnterior is TelaCadastroPesquisaControleVisita ) {
        //         var janelaControleVisita: TelaCadastroPesquisaControleVisita = telaAnterior as TelaCadastroPesquisaControleVisita;
        //         janelaControleVisita.txtOS.text = event.result.id;
        //     } else if( telaAnterior is TelaCadastroPesquisaSatisfacaoCliente ) {
        //         var janelaSatisfacao: TelaCadastroPesquisaSatisfacaoCliente = telaAnterior as TelaCadastroPesquisaSatisfacaoCliente;
        //         janelaSatisfacao.txtOrdemServico.text = event.result.id;
        //         janelaSatisfacao.txtQuestao5.text = "O.S. sem descrição.";
        //     } else if( telaAnterior is TelaCadastroPesquisaAtendimentoTelefonico ) {
        //         var janelaAtendimentoTelefonico: TelaCadastroPesquisaAtendimentoTelefonico = telaAnterior as TelaCadastroPesquisaAtendimentoTelefonico;
        //         janelaAtendimentoTelefonico.txtOrdemServicoPendencia.text = event.result.id;
        //     } else if( telaAnterior is TelaCadastroControleVisita ){
        //         var telaCadastroControleVisita: TelaCadastroControleVisita = telaAnterior as TelaCadastroControleVisita;
        //         telaCadastroControleVisita.txtOrdemServico.text = event.result.id;
        //     } else if( telaAnterior is TelaCadastroListagemChecklistProduto ) {
        //         var telaCadastroListagemChecklistProduto: TelaCadastroListagemChecklistProduto  = telaAnterior as TelaCadastroListagemChecklistProduto;
        //         telaCadastroListagemChecklistProduto.setOSRecemAberta = event.result as OrdemServico;
        //     }
            
        //     return;
        // }

        this.lnkBtnTicket = true;
        this.lnkBtnTicketText = "O.S: " + (res.data.body).id;
        this.codigoUltimaOSAberta = (res.data.body).id;
        
        this.btnSalvar = true;
        this.formulario.controls['txtNome'].markAsTouched();
        
        if( this.hbxMotivoAlteracao ){
            this.motivoResultadoAlteracaoOS.fkIdOrdemServico = Number( (res.data.body).id );
            await this.motivoResultadoOsAlterada()
        }
        
        if (this.formulario.controls['cmbTipoAtendimento'].value == TipoAtendimento.VALOR_TELEFONE || this.formulario.controls['cmbTipoAtendimento'].value == TipoAtendimento.VALOR_WEBCHAT || this.formulario.controls['cmbTipoAtendimento'].value == TipoAtendimento.VALOR_SUPORTEREMOTO){
                this.agendarTecnico();
        }
        
        if (this._usuario.fkIdVendedor != this.formulario.controls['cmbTecnico'].value){
            this.notificacaoGlobo.fkIdTecnicoOrigem = this._usuario.fkIdVendedor;
            this.notificacaoGlobo.fkIdTecnicoDestino = this.formulario.controls['cmbTecnico'].value;
            this.notificacaoGlobo.fkIdOrdemServico = (res.data.body).id;
            
            await this.salvarNotificacaoGlobo();
        }
        this.limparCampos();
    }

    private async salvarNotificacaoGlobo(){
        try {
            await this._notificacaoGloboService.novaNotificacao(this.notificacaoGlobo);
         } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }

    }

    private async agendarTecnico(){
        //parou aqui
    }

    private async motivoResultadoOsAlterada(){
        try {
            let res = await this._motivoResultadoAlteracaoOSService.salvar(this.motivoResultadoAlteracaoOS)
            if(AmfUtil.validarResponse(res)){
                this.limparCampos()
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    limparCampos() {
        this.ordemServico = new OrdemServico();
        this.suptec = new Suptec();
        this.protec = new Protec();

        this.formulario.reset();
        this.hbxMotivoAlteracao = false
        this.hbxResultadoAlteracao = false;

        if( this.formulario.controls['cmbTipoAtendimento'].value && ( this.formulario.controls['cmbTipoAtendimento'].value == TipoAtendimento.VALOR_RETORNO || this.formulario.controls['cmbTipoAtendimento'].value == TipoAtendimento.VALOR_RETORNOPROGRAMADO )) {
            this.formulario.controls['txtDescricao'].setValue("RETORNAR LIGACAO - ")
        } else {
            this.formulario.controls['txtDescricao'].setValue("")
        }

        this.lblTecnicoAgendamentoExterno = false;
        this.lblTecnicoAgendamentoInterno = false;
        this.lblTecnicoAgendamentoAusente = false;
        this.lblClienteInativo = false;
        
        this.limparDadosUltimoAtendimento();
    }

    private async salvarFiltro(){
        let usuarioFiltro: UsuarioFiltro = new UsuarioFiltro();
        usuarioFiltro.fkIdWebUsuario = this._usuario.id;
        usuarioFiltro.nomeTela = UsuarioFiltro.TELA_CADASTRO_ORDEM_SERVICO;
        usuarioFiltro.nomeFiltro = UsuarioFiltro.TIPO_DE_ATENDIMENTO;
        usuarioFiltro.valorFiltro =  this.formulario.controls['cmbTipoAtendimento'].value;

        try {
            let res = await this._usuarioFiltroService.salvar(usuarioFiltro);

            if(AmfUtil.validarResponse(res)){
                let filtros = new Array();
                filtros.push(new Filtro( FiltroConst.USUARIO_FILTRO_ID_USUARIO, this._usuario.id.toString()));
                this.listarFiltro(filtros)
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    private async listarFiltro(filtros: any[]){
        try {
            let res = await this._usuarioFiltroService.listar(filtros)
            if(AmfUtil.validarResponse(res)){
                this._usuario.filtros = Object.assign(new Array(), res.data.body)
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    private validarCampo(): boolean{
        let formValue = this.formulario.value;
        if(!formValue.txtCodigoClienteSgsCli.value || !formValue.txtCodigoClienteCadCli){
            this._notificationService.warning(AlertConst.TITLE_WARNING, "Código do Cliente é campo Obrigatório.");
            return false;
        } else if(!formValue.txtNome){
            this._notificationService.warning(AlertConst.TITLE_WARNING, "Nome Fantasia Inválido");
            this.formulario.controls['txtNome'].markAsTouched()
            return false;
        }else if(!formValue.txtRazao){
            this._notificationService.warning(AlertConst.TITLE_WARNING, "Razão Inválido");
            this.formulario.controls['txtRazao'].markAsTouched()
            return false;
        }else if(!formValue.txtContato){
            this._notificationService.warning(AlertConst.TITLE_WARNING, "Contato Inválido");
            this.formulario.controls['txtContato'].markAsTouched()
            return false;
        }else if(!formValue.cmbTipoAtendimento){
            this._notificationService.warning(AlertConst.TITLE_WARNING, "Tipo de Atendimento é campo Obrigatório");
            this.formulario.controls['cmbTipoAtendimento'].markAsTouched()
            return false;
        }else if(!formValue.cmbTecnico){
            this._notificationService.warning(AlertConst.TITLE_WARNING, "Técnico é um campo Obrigatorio");
            this.formulario.controls['cmbTecnico'].markAsTouched()
            return false;
        }
        return true;
    }

    private async buscarDataHoraServidor(){
        try {
            let res = await this._utilitarioService.dataHoraAtual()
            if(AmfUtil.validarResponse(res)){
                this.dataAtual = res.data.body;
            }

            this.listarAgendamentosAtuais();
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    private async listarAgendamentosAtuais(){
        let filtroTecnico = new Filtro(FiltroConst.AGENDAMENTO_TECNICO_FK_ID_TECNICO, this.formulario.controls['cmbTecnico'].value )
        let filtroIntervalo = new Array()
        filtroIntervalo.push( this.dataAtual )
        filtroIntervalo.push( this.dataAtual )
        filtroIntervalo.push( this.dataAtual )
        filtroIntervalo.push( this.dataAtual )
        let filtroDataIntervalo = new Filtro(FiltroConst.AGENDAMENTO_TECNICO_INTERVALO, filtroIntervalo.toString().replace( /,/gi, FiltroConst.SEPARADOR_VALORES_FILTRO ));
        
        let filtros = new Array();
        filtros.push(filtroTecnico);
        filtros.push(filtroDataIntervalo);

        let tecnico = this.cmbTecnico.find(t => t.codigo == this.formulario.controls['cmbTecnico'].value);

        try {
            let res = await this._agendamentoGeralSuporteService.listar(filtros);
            if(AmfUtil.validarResponse(res)){
                let agendamentos = Object.assign(new Array(), res.data.body);
                if(agendamentos.length > 0){
                    if(agendamentos[0].tipoAgendamentoTecnico.notificacaoTransfAbertura == "S"){
                        this._alertService.questionYesNo(AlertConst.TITLE_WARNING, "O usuário " + tecnico.nome + " está com agendamento " + agendamentos.getItemAt( 0 ).atividadeGeral.nome + ". Deseja transferir/abrir O.S ?", this, () => {
                            this.formulario.controls['cmbTecnico'].setValue(""); 
                            this.formulario.controls['cmbTecnico'].markAsTouched();
                        })
                    }
                    let parametroidAgendamentoAtendimento = this._parametro.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO) || new Parametro;
                    this.idAgendamentoAtendimento = parametroidAgendamentoAtendimento.valorParametro;
                    
                    let parametroidAgendamentoPlantao = this._parametro.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO) || new Parametro;
                    this.idAgendamentoPlantao = parametroidAgendamentoPlantao.valorParametro;

                    if( agendamentos[0].atividadeGeral.id.toString() == this.idAgendamentoAtendimento || agendamentos.getItemAt( 0 ).atividadeGeral.id.toString() == this.idAgendamentoPlantao ) {
                        this.lblTecnicoAgendamentoExterno = false;
                        this.lblTecnicoAgendamentoAusente = false;
                        this.lblTecnicoAgendamentoInterno = false;
                        this.lblTecnicoAgendamentoDisponivel = true;
                        this.lblClienteInativo = false;
                        return;
                    }

                    switch( agendamentos.getItemAt( 0 ).atividadeGeral.tipoAgendamento ) {
							
                        case AtividadeGeral.INTERNO:
                            this.lblTecnicoAgendamentoExterno = false;
                            this.lblTecnicoAgendamentoAusente = false;
                            this.lblTecnicoAgendamentoDisponivel = false;
                            this.lblTecnicoAgendamentoInterno = true;
                            this.lblClienteInativo = false;
                            break;
                        
                        case AtividadeGeral.EXTERNO:
                            this.lblTecnicoAgendamentoAusente = false;
                            this.lblTecnicoAgendamentoInterno = false;
                            this.lblTecnicoAgendamentoDisponivel = false;
                            this.lblTecnicoAgendamentoExterno = true;
                            this.lblClienteInativo = false;
                            break;
                        
                        case AtividadeGeral.AUSENTE:
                            this.lblTecnicoAgendamentoExterno = false;
                            this.lblTecnicoAgendamentoInterno = false;
                            this.lblTecnicoAgendamentoDisponivel = false;
                            this.lblTecnicoAgendamentoAusente = true;
                            this.lblClienteInativo = false;
                            break;
                    }
                } else {
                    this.lblTecnicoAgendamentoExterno = false;
                    this.lblTecnicoAgendamentoInterno = false;
                    this.lblTecnicoAgendamentoAusente = false;
                    this.lblTecnicoAgendamentoDisponivel = false;
                }

                this.horaAtualServidor();
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    private async horaAtualServidor(){
        try {
            let res = await this._utilitarioService.horarioAtual("HHMM");
            if(AmfUtil.validarResponse(res)){
                this.horaFimAtualServidor = res.data.body;
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    private resultadoBuscaCliente(cliente: Cliente): boolean{
        this.listaInformacao(cliente)
        this.verificarModalidadeAtendimento()
        this.formulario.controls['txtContato'].markAsTouched()
        return true;
    }

    private iniciarIterval(){
        this.timerAtualizarListagem = setInterval(() => {
            this.listarClienteLigacao();
        },Number(this.tempoAtualizacaoListagemTelefone) * 1000);
    }

    private ocultarVisualizarLigacaoCliente(){
        if( this.hbLigacaoCliente ) {
            this.hbLigacaoCliente = false;
            this.timerDesliga();
            this.btnMostraOcultaListagem = "Mostrar Listagem";
        }else{
            this.hbLigacaoCliente = true;
            this.timerDesliga();
            this.btnMostraOcultaListagem = "Ocultar Listagem";
        }
    }

    private fechar(){
        this.timerDesliga()
    }

    private timerLigado(){
        if (this.timerAtualizarListagem) {
            this.listarClienteLigacao();
            this.iniciarIterval();
        }
    }

    private timerDesliga(){
        if(this.timerAtualizarListagem){
            clearInterval(this.timerAtualizarListagem);
        }
    }

    private async listarClienteLigacao(){
        try {
            let res = await this._clienteLigacaoService.listar([]);
            if(AmfUtil.validarResponse(res)){
                if(this.clienteLigacaoClicado == null){
                    this.gdDados = Object.assign(new Array(), res.data.body) 
                }else{
                    this.gdDados = new Array();
                    this.gdDados.push(this.clienteLigacaoClicado);
                    
                    let dadosTemp  =  Object.assign(new Array(), res.data.body) 
                    for(let i:number = 0; i < dadosTemp.length; i++){
                        if(new ClienteLigacao(dadosTemp[i]).telefone == this.clienteLigacaoClicado.telefone){
                            dadosTemp.splice(i, 1)
                        }
                    }
                    
                    this.gdDados.push(dadosTemp)
                }
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    private listaInformacao(cliente: Cliente){
        if(this.cliente != null && this.cliente.cadcli.codcli10 != cliente.cadcli.codcli10){
            if(this.clienteLigacaoClicado != null){
                this.clienteLigacaoClicado.corLinha = false;
            }
            this.clienteLigacaoClicado = new ClienteLigacao();
        }

        this.cliente = cliente;
        if( (cliente.sgscli.nomeempr.indexOf("- ADM") >= 0) && (cliente.sgscli.nomeempr != null) ){
            this.txtClientePendencia = "Entrar em Contato com Administrativo";
        } else {
            this.txtClientePendencia = "";
        }

        this.formulario.controls['txtNome'].setValue(cliente.cadcli.nomefan10);
        this.formulario.controls['txtRazao'].setValue(cliente.cadcli.razsoc10);
        this.formulario.controls['txtCPF'].setValue(cliente.cadcli.cgccpf10);
        this.formulario.controls['txtTecnicoResponsavel'].setValue(cliente.nomeResponsavel);
        this.formulario.controls['txtParceiro'].setValue(cliente.parceiro);
        this.formulario.controls['txtClassificacao'].setValue(cliente.classificacao);
        this.formulario.controls['txtCodigoClienteSgsCli'].setValue(cliente.sgscli.empresa);
        this.formulario.controls['txtCodigoClienteCadCli'].setValue(cliente.cadcli.codcli10);
        this.formulario.controls['txtProdutos'].setValue(cliente.sgscli.produtos);
        this.formulario.controls['txtParceiro2'].setValue(cliente.parceiro2);
        this.formulario.controls['txtContato'].markAsTouched();

        if ( cliente.situacao == "Inativo" ){	
            this._alertService.questionYesNo(AlertConst.TITLE_WARNING,"Esse cliente esta com situação Inativa! Deseja abrir ordem de serviço?",() => this.clienteInativoCloseHandler("s"), () => this.clienteInativoCloseHandler("n")) 
        } else {
            this.lblClienteInativo = false; 
        }

        this.carregarDadosUltimoAtendimento();

    }

    private async carregarDadosUltimoAtendimento(){
        try {
            let res = await this._ticketHistoricoService.localizarUltimoHistoricoCliente(this.cliente.cadcli.codcli10)
            let ultimoTicketHistorico: TicketHistorico = Object.assign(new TicketHistorico(), res.data.body);
            this.labelUltimoAtendimento = true;
            this.camposUltimoAtendimento = false;
            this.mensagemUltimoAtendimento = true;
            if(AmfUtil.validarResponse(res)){
                this.labelUltimoAtendimento = true;
                this.camposUltimoAtendimento = true;
                if(!ultimoTicketHistorico){
                    this.limparDadosUltimoAtendimento();
                    return;
                }
                if(ultimoTicketHistorico.fkIdCodord > 0){
                    this.btnOrdemdeServico = true;
                    this.btnOrdemdeServicoLabel = ultimoTicketHistorico.fkIdCodord.toString();
                }

                this.txtCodTecnicoUltimoAtendimento = ultimoTicketHistorico.fkIdVendedor.toString();
                this.txtTecnicoUltimoAtendimento = ultimoTicketHistorico.nomeTecnico;

                for (let index = 0; index < this.tipoDeAtendimento.length; index++) {
                    if (ultimoTicketHistorico.tipoAtendimento == this.tipoDeAtendimento[index].value) {
                        this.txtTipoAtendimentoUltimoAtendimento = this.tipoDeAtendimento[index].label;
                        break;
                    }
                }
                this.lblDataUltimoAtendimento = DateField.dateFormat("DD/MM/YY",ultimoTicketHistorico.dataInicio);
                this.lblHoraUltimoAtendimento = ultimoTicketHistorico.horaInicio;
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message); 
        }
    }

    private limparDadosUltimoAtendimento(){
        this.txtCodTecnicoUltimoAtendimento = "";
        this.txtTecnicoUltimoAtendimento = "";
        this.txtTipoAtendimentoUltimoAtendimento = "";
        this.lblDataUltimoAtendimento = "";
        this.lblHoraUltimoAtendimento = "";
    }

    private clienteInativoCloseHandler(opcao: string){
        if (opcao == "s"){
            this.lblTecnicoAgendamentoExterno = false;
            this.lblTecnicoAgendamentoAusente = false;
            this.lblTecnicoAgendamentoInterno = false;
            this.lblTecnicoAgendamentoDisponivel = false;
            this.lblClienteInativo = true;
        }
        else
        {
            this.cliente = new Cliente;
            this.formulario.controls['txtNome'].setValue(this.cliente.cadcli.nomefan10);
            this.formulario.controls['txtRazao'].setValue(this.cliente.cadcli.razsoc10);
            this.formulario.controls['txtCPF'].setValue(this.cliente.cadcli.cgccpf10);
            this.formulario.controls['txtTecnicoResponsavel'].setValue(this.cliente.nomeResponsavel);
            this.formulario.controls['txtParceiro'].setValue(this.cliente.parceiro);
            this.formulario.controls['txtClassificacao'].setValue(this.cliente.classificacao);
            this.formulario.controls['txtCodigoClienteSgsCli'].setValue('');
            this.formulario.controls['txtCodigoClienteCadCli'].setValue('');
            this.formulario.controls['txtProdutos'].setValue(this.cliente.sgscli.produtos);
            this.formulario.controls['txtParceiro2'].setValue(this.cliente.parceiro2);
            this.formulario.controls['txtNome'].markAsTouched();
            this.lblClienteInativo = false;
        }
    }

    private verificarModalidadeAtendimento(){
        for (let index = 0; index < this.modalidadeAtendimento.length; index++) {
            let modalidade = this.modalidadeAtendimento[index]
            if(modalidade.codigo == this.cliente.sgscli.tipatend && (modalidade.atendimento == "C" || modalidade.atendimento == "R")){
                this.abrirAviso(this.cliente.sgscli.empresa, this.cliente.cadcli.codcli10, modalidade)
            }
        }
    }

    private abrirAviso(mpresa: Number, cadcli: Number, modalidade: ModalidadeAtendimento){
        // parou aqui
    }

    private async verificaTipoAtendimento(){
        if(this.formulario.controls['cmbTipoAtendimento'].value){
            if(this.formulario.controls['cmbTipoAtendimento'].value == TipoAtendimento.VALOR_RETORNO){
                if(this.formulario.controls['txtDescricao'].value){
                    this.formulario.controls['txtDescricao'].setValue("RETORNAR LIGACAO - ");
                }else{
                    let textoRetorno = this.formulario.controls['txtDescricao'].value;
                    if(textoRetorno.substring(0, 19) != "RETORNAR LIGACAO - "){
                        this.formulario.controls['txtDescricao'].setValue("RETORNAR LIGACAO - " + textoRetorno.substring(0, this.formulario.controls['txtDescricao'].value.length - 19));
                    }
                }
                this.hbxObsDadosRetorno = false;

            }else if(this.formulario.controls['cmbTipoAtendimento'].value == TipoAtendimento.VALOR_RETORNOPROGRAMADO){
                if(this.formulario.controls['txtDescricao'].value){
                    this.formulario.controls['txtDescricao'].setValue("RETORNAR LIGACAO - ");
                }else{
                    let textoProgramado = this.formulario.controls['txtDescricao'].value;
                    if(textoProgramado.substring(0, 19) != "RETORNAR LIGACAO - "){
                        this.formulario.controls['txtDescricao'].setValue("RETORNAR LIGACAO - " + textoProgramado.substring(0, this.formulario.controls['txtDescricao'].value.length - 19));
                    }
                }
                this.hbxObsDadosRetorno = true;
            }else{
                let textoProcurado = this.formulario.controls['txtDescricao'].value;
                if(textoProcurado.substring(0, 19) == "RETORNAR LIGACAO - "){
                    this.formulario.controls['txtDescricao'].setValue(textoProcurado.substring(19, textoProcurado.length));
                }
                this.hbxObsDadosRetorno = false
            }
            this.formulario.controls['txtDescricao'].markAsTouched();
        }
    }

    private async tecnico(){
        try {
            let filtros = new Array();
            filtros.push(new Filtro( FiltroConst.TABVEN_DATA_SITUACAO, "null" ));
            let res = await this._tabVenService.listarAtivo(filtros);
            if(AmfUtil.validarResponse(res)){
                this.cmbTecnico = res.data.body.map((tec: any) => ({"label": tec.codigo + " - " + tec.nome,"value": tec.codigo}));
                this.formulario.controls['txtNome'].markAsTouched();
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message);
        }
    }

    private async listarAgregado(){
        try {
            let res = await this._ordemServicoService.listarAgregado();
            if(AmfUtil.validarResponse(res)){
                let resultado = Object.assign(new Array(), res.data.body)
                let resultadoCategoria = resultado[1];
                this.cmbCategoria = resultadoCategoria["DADOS"].map((cat: any) => ({"label": cat.codigo + " " + cat.descricao, "value": cat.codigo}));
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message);
        }
    }


    private async listarModalidadeAtendimentoCliente(){
        try {
            let res = await this._modalidadeAtendimentoService.listar()
            if(AmfUtil.validarResponse(res)){
                this.modalidadeAtendimento = Object.assign(new Array(), res.data.body);
            }
        } catch (error: any) {
            console.error(error)
            this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message);
        }
    }

    private async formularioBuilder() {
        let data = await (await this._utilitarioService.dataAtual('YYYY-MM-DD')).data.body;
        this.dataAtual = data;
        this.formulario = new FormGroup({
            txtCodigoClienteSgsCli: new FormControl('', Validators.required),
            txtContato: new FormControl('', Validators.required),
            txtNome: new FormControl('', Validators.required),
            txtRazao: new FormControl('', Validators.required),
            txtCPF: new FormControl('', Validators.required),
            txtCodigoClienteCadCli: new FormControl('', Validators.required),
            txtTecnicoResponsavel: new FormControl(''),
            txtParceiro: new FormControl('', Validators.required),
            txtParceiro2: new FormControl('', Validators.required),
            txtClassificacao: new FormControl(''),
            txtProdutos: new FormControl(''),
            cmbTecnico: new FormControl('', Validators.required),
            cmbCategoria: new FormControl(''),
            cmbTipoAtendimento: new FormControl(''),
            ckParceiro: new FormControl('N'),
            txtDescricao: new FormControl(''),
            txtAlteracao: new FormControl(''),
            txtResultado: new FormControl(''),
            dtDataRetorno: new FormControl(''),
            // txtHorarioRetorno: new FormControl(''),
            txtObservacao: new FormControl(''),
            chkOSReclamacao: new FormControl(false)
        });

    }


    // async onActivate(row: any) {
    //     if (row.telefone) {
    //         this.foneClick = row.telefone.replaceAll('-', '').replaceAll('(', '').replaceAll(')', '');
    //         await this.loadBuscarPorTelefone();
    //         this.open(this.buscarPorTelefone[0]);
    //     }
        
    // }

    // async executarModar() {
    //     // this.OS.telaPrincipal = false;
    //     this._usuario = await this._usuarioStorage.get();
    //     this.titulo = "Nova Ordem de Serviço";
    //     // this.modal.show();
    //     this.loadClienteLigacao();
    //     this.loadTecnicos();
    //     this.loadCategorias();
    // }


    // onCloseModal() {
    //     this.resultadoPesquisa(this.modalListagem.afterBuscar);
    // }

    // carregarOS(os: number) {
    //     this.closed();
    //     this._homeComponent.openOrdemServico(os)
    // }


    // onBuscar() {
    //     // this.modalListagem.open();
    // }



    // resultadoPesquisa(buscar: any){
    //     if (buscar) {
    //         this.ultimaOSAberta = 0;
    //         let varBuscar = buscar;
    //         this._cliente = varBuscar;
    //         this.formulario.controls['contato'].markAsTouched({});
    //         this.loadHistoricoOrdemServico(varBuscar.cadcli.codcli10);
    //         this.situacao = varBuscar.situacao;
    //         this.situacao == 'Inativo' ? this._alertService.messageV2("Atenção", "Esse cliente está com a situação Inativa!", "warning", "Ok") : null;
    //         this.formulario.controls['clienteSgs'].setValue(varBuscar.sgscli.empresa);
    //         this.formulario.controls['nome'].setValue(varBuscar.cadcli.razsoc10);
    //         this.formulario.controls['fantasia'].setValue(varBuscar.cadcli.nomefan10);
    //         this.formulario.controls['cnpjClienteSG'].setValue(varBuscar.cadcli.cgccpf10);
    //         this.formulario.controls['cadCli'].setValue(varBuscar.cadcli.codcli10);
    //         this.formulario.controls['tecnicoResponsavel'].setValue(varBuscar.nomeResponsavel);
    //         this.formulario.controls['distribuidor'].setValue(varBuscar.parceiro);
    //         this.formulario.controls['produtos'].setValue(varBuscar.coluna7.toString());
    //         this.formulario.controls['tecnico'].setValue(this._usuario.fkIdVendedor);
    //         this.formulario.controls['classificacao'].setValue(varBuscar.classificacao);
    //         this.formulario.controls['categoria'].setValue('2');
    //         this.formulario.controls['tipoAtendimento'].setValue('telefone');
    //         this.formulario.controls['descricaoOS'].setValue('');
    //         this.formulario.controls['cliente'].setValue(this._cliente);
    //         this.formulario.controls['codigoTecnico'].setValue(this._usuario.fkIdVendedor);
    //         this.formulario.controls['usuarioLogado'].setValue(this._usuario.fkIdVendedor);
    //         this.formulario.controls['osReclamacao'].setValue(false);
    //     }
    //     this.formulario.controls['tipoAtendimento'].value != '' ? null : this.formulario.controls['tipoAtendimento'].setValue('nenhum');

    // }

    // async salvar(){
    //     if(this.formulario.controls['tipoAtendimento'].value){
    //         this.ordemServico.tipoAtendimento = this.formulario.controls['tipoAtendimento'].value;
    //     }else {
    //         this.ordemServico.tipoAtendimento = TipoAtendimento.VALOR_NENHUM;
    //     }

    //     if(this.ordemServico.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO){
    //         if(!this.formulario.controls['tecData'].value){
    //             this._alertService.message(AlertConst.TITLE_WARNING, "Existe campo invalidos!");
    //             this.formulario.controls['tecData'].invalid;
    //             return;
    //         }
    //     }



    //     let dataRetorno = new Date()
	// 	let dataHoje = new Date()

    //     dataRetorno = new Date(this.formulario.controls['tecData'].value);
    //     dataHoje = this.dataAtual;

    //     if(dataHoje > dataRetorno){
    //         this._alertService.message(AlertConst.TITLE_WARNING, "Digite um horário de retorno posterior ao atual!");
    //         this.formulario.controls['tecData'].invalid;
    //         return;
    //     }

    //     this.formulario.controls['tecnico'].invalid;

    //     if(!FunctionsUtil.verificarAcaoUsuarioComplemento(Number(this.formulario.controls['tecnico'].value), UsuarioAcaoConst.USUARIO_PASSAR_OS, this._usuario, this._usuarioAcao )){
    //         this._alertService.message(AlertConst.TITLE_WARNING, "Sem permissão de transferir O.S para usuario");
    //         return;
    //     }

    //     if(!this._cliente || this.formulario.controls['cadCli'].value != this._cliente.cadcli.codcli10.toString()){
    //         this._alertService.message( AlertConst.TITLE_WARNING, "O cliente digitado no campo Cód. Cadcli é diferente do cliente carregado. Faça a pesquisa novamente!");
    //         return;
    //     }

    //     this.suptec.codcli = this.formulario.controls['cadCli'].value;
    //     this.suptec.contato = this.formulario.controls['contato'].value;
    //     this.suptec.usuaber = this._usuario.login.toUpperCase().substring( 0, 10 );

    //     if(this.formulario.controls['osReclamacao'].value){
    //         this.suptec.codcat = 6
    //     }

    //     if (this.formulario.controls['categoria'].value) {
    //         this.suptec.codcat = this.formulario.controls['categoria'].value;
    //     }
        
    //     this.protec.tecnico = this.formulario.controls['tecnico'].value;

    //     if( this.ordemServico.tipoAtendimento == TipoAtendimento.VALOR_RETORNO || this.ordemServico.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO ) {
    //         this.suptec.codsitant = 9;
    //     } else {
    //         this.suptec.codsitant = 0;
    //     }

    //     if( this.categoriaComMotivo){
					
    //         if (!this.formulario.controls['motivoAlteracao'].value) {
    //             this._notificationService.warning(AlertConst.TITLE_WARNING,"Motivo da Alteração é obrigatório para essa categoria");
    //             // txtAlteracao.setFocus();
    //             return;
    //         } else {
    //             this.motivoResultadoAlteracaoOS.motivo = this.formulario.controls['motivoAlteracao'].value;
    //         }
            
    //         if (!this.formulario.controls['resultadoAlteracao'].value ) {
    //             this._notificationService.warning(AlertConst.TITLE_WARNING,"Resultado da Alteração é obrigatório para essa categoria");
    //             // txtResultado.setFocus();
    //             return;
    //         } else {
    //             this.motivoResultadoAlteracaoOS.resultado = this.formulario.controls['resultadoAlteracao'].value;
    //         }
    //     }
        
    //     this.suptec.descricao1 = this.formulario.controls['descricaoOS'].value;
    //     this.ordemServico.suptec = this.suptec;
    //     this.ordemServico.protec = this.protec;
    //     this.ordemServico.usuarioLogado = this._usuario.id;
    //     this.ordemServico.contatoParceiro = this.formulario.controls['contatoParceiro'].value ? "S" : "N";
    //     let dataHora = this.formulario.controls['tecData'].value.split();
    //     this.ordemServico.ultimoHistorico.dataRetornoProgramado = dataHora[0];
    //     this.ordemServico.ultimoHistorico.horaRetornoProgramado = dataHora[1] + ":00";
    //     this.ordemServico.ultimoHistorico.observacao = this.formulario.controls['tecObservacao'].value;
    //     this.ordemServico.salvoAutomatico = " TELA DE CADASTRO ";


    //     try {
    //         let res: any;
    //         if(this.clienteLigacao){
    //             res = await this._ordemServicoService.salvarComTelefone(this.ordemServico, this.clienteLigacao)
    //         }else {
    //             res = await this._ordemServicoService.salvar(this.ordemServico)
    //         }

    //         if(AmfUtil.validarResponse(res)){
    //             if(this.clienteLigacao != null){
	// 				this.clienteLigacao.corLinha = false;
	// 			}
    //             this.clienteLigacao = new ClienteLigacao();
	// 			var usuarioFiltro: UsuarioFiltro = new UsuarioFiltro();
	// 			usuarioFiltro.fkIdWebUsuario = this._usuario.id;
	// 			usuarioFiltro.nomeTela = UsuarioFiltro.TELA_CADASTRO_ORDEM_SERVICO;
	// 			usuarioFiltro.nomeFiltro = UsuarioFiltro.TIPO_DE_ATENDIMENTO;
	// 			usuarioFiltro.valorFiltro = this.formulario.controls['tipoAtendimento'].value;

    //             this.salvarUsuarioFiltro(usuarioFiltro)


    //             // if( telaAnterior != null ) {
	// 			// 	this.fechar();
					
	// 			// 	if( telaAnterior is TelaCadastroPesquisaControleVisita ) {
	// 			// 		var janelaControleVisita: TelaCadastroPesquisaControleVisita = telaAnterior as TelaCadastroPesquisaControleVisita;
	// 			// 		janelaControleVisita.txtOS.text = event.result.id;
	// 			// 	} else if( telaAnterior is TelaCadastroPesquisaSatisfacaoCliente ) {
	// 			// 		var janelaSatisfacao: TelaCadastroPesquisaSatisfacaoCliente = telaAnterior as TelaCadastroPesquisaSatisfacaoCliente;
	// 			// 		janelaSatisfacao.txtOrdemServico.text = event.result.id;
	// 			// 		janelaSatisfacao.txtQuestao5.text = "O.S. sem descrição.";
	// 			// 	} else if( telaAnterior is TelaCadastroPesquisaAtendimentoTelefonico ) {
	// 			// 		var janelaAtendimentoTelefonico: TelaCadastroPesquisaAtendimentoTelefonico = telaAnterior as TelaCadastroPesquisaAtendimentoTelefonico;
	// 			// 		janelaAtendimentoTelefonico.txtOrdemServicoPendencia.text = event.result.id;
	// 			// 	} else if( telaAnterior is TelaCadastroControleVisita ){
	// 			// 		var telaCadastroControleVisita: TelaCadastroControleVisita = telaAnterior as TelaCadastroControleVisita;
	// 			// 		telaCadastroControleVisita.txtOrdemServico.text = event.result.id;
	// 			// 	} else if( telaAnterior is TelaCadastroListagemChecklistProduto ) {
	// 			// 		var telaCadastroListagemChecklistProduto: TelaCadastroListagemChecklistProduto  = telaAnterior as TelaCadastroListagemChecklistProduto;
	// 			// 		telaCadastroListagemChecklistProduto.setOSRecemAberta = event.result as OrdemServico;
	// 			// 	}
					
	// 			// 	return;
	// 			// }

    //             this.ultimaOSAberta = "O.S: " + res.data.body;

    //             if( this.categoriaComMotivo){
	// 				this.motivoResultadoAlteracaoOS.fkIdOrdemServico = res.data.body;

    //                 try {
    //                     let res = await this._motivoResultadoAlteracaoOSService.salvar(this.motivoResultadoAlteracaoOS)
    //                     if(AmfUtil.validarResponse(res)){
    //                         this.limparCampos();
    //                     }
    //                 } catch (error: any) {
    //                     console.error(error)
    //                     this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message);
    //                 }
	// 			}

    //             if (this.formulario.controls['tipoAtendimento'].value == TipoAtendimento.LABEL_TELEFONE ||this.formulario.controls['tipoAtendimento'].value == TipoAtendimento.LABEL_WEBCHAT ||this.formulario.controls['tipoAtendimento'].value == TipoAtendimento.LABEL_SUPORTEREMOTO){
	// 				this.agendarTecnico();
	// 			}
				
	// 			if (this._usuario.fkIdVendedor != this.formulario.controls['tecnico'].value){
	// 				// NotificacaoGlobo.fkIdTecnicoOrigem = this._usuario.fkIdVendedor;
	// 				// notificacaoGlobo.fkIdTecnicoDestino = this.formulario.controls['tecnico'].value;
	// 				// notificacaoGlobo.fkIdOrdemServico = res.data.body;
					
	// 				// salvarNotificacaoGlobo(notificacaoGlobo);
	// 			}
				
				
	// 			this.limparCampos();

    //         }
    //     } catch (error: any) {
    //         console.error(error)
    //         this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message);
    //     }
    // }

    // agendarTecnico(): void {
				
    //     // agendamentoGeral.dataInicio = DateField.dateToString( SGPSWeb.dataHoraServidor, "DD/MM/YYYY") + " " + SGPSWeb.dataHoraServidor.getHours() + ":" + SGPSWeb.dataHoraServidor.getMinutes() + ":01";
    //     // agendamentoGeral.horaInicio = SGPSWeb.dataHoraServidor.getHours() + ":" + SGPSWeb.dataHoraServidor.getMinutes() + ":01";
    //     // agendamentoGeral.ticket = codigoUltimaOSAberta;
    //     // agendamentoGeral.tipo = "R";
    //     // agendamentoGeral.descricao = cmbTipoAtendimento.selectedLabel;
    //     // agendamentoGeral.fkCodcliCadcli = cliente.cadcli.codcli10;
    //     // agendamentoGeral.dataFim = DateField.dateToString( SGPSWeb.dataHoraServidor, "DD/MM/YYYY") + " " + "00:00:00";
    //     // agendamentoGeral.horaFim = "00:00:00";
        
    //     // if (Functions.getEmpresa() == "rjk"){
    //     //     agendamentoGeral.fkIdWebAtividadeGeral = 22;
    //     // }else{
    //     //     agendamentoGeral.fkIdWebAtividadeGeral = 56;				
    //     // }
        
    //     // agendamentoGeral.fkIdTecnico = cmbTecnico.selectedItem.codigo;
    //     // agendamentoGeral.agendadoPor = SGPSWeb.usuario.tabven.nome;
        
        
    //     // objetoRemoto = new ObjetoRemoto( onResultSalvarAgendamento, Service.AGENDAMENTO_GERAL_SUPORTE, true );
    //     // objetoRemoto.getOperation("salvarRapido").send( agendamentoGeral, agendamentoGeral.fkIdWebAtividadeGeral);
        
    // }

    // limparCampos() {
    //     this.ordemServico = new OrdemServico();
    //     this.suptec = new Suptec();
    //     this.protec = new Protec();

    //     this.formulario.reset();
    //     this.categoriaComMotivo = false
    //     // hbxResultadoAlteracao.visible = false;
    //     // hbxResultadoAlteracao.includeInLayout = false;
        
    // }
   

    // async salvarUsuarioFiltro(usuarioFiltro: UsuarioFiltro){
    //     try {
    //         let res = await this._usuarioFiltroService.salvar(usuarioFiltro)
    //         if(AmfUtil.validarResponse(res)){
    //             let filtros = new Array();
    //             filtros.push( new Filtro( FiltroConst.USUARIO_FILTRO_ID_USUARIO, this._usuario.id.toString()));

    //             try {
    //                 let res = await this._usuarioFiltroService.listar(filtros) 
    //                 if(AmfUtil.validarResponse(res)){
    //                     this._usuario.filtros = res.data.body;
    //                     this._usuarioStorage.set(this._usuario);
    //                 }
    //             } catch (error: any) {
    //                 console.error(error)
    //                 this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message);
    //             }
    //         }
    //     } catch (error: any) {
    //         console.error(error)
    //         this._notificationService.error(AlertConst.TITLE_DEFAULT,error.message);
    //     }
    // }

    // async loadClienteLigacao() {
    //     this.cleanForm();
    //     try {
    //         let res = await this._clienteLigacaoService.listar([]);
    //         if (AmfUtil.validarResponse(res)) {
    //             this.clienteLigacao = res.data.body;
    //         }
    //     } catch (e: any) {
    //         this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    //     }
    // }

    // cleanForm() {
    //     this.ultimaOSAberta = 0;
    //     this.situacao = "";
    //     this.formularioBuilder();
    //     this.historicoOs = "";
    //     this.listaHistorico = null;
    // }

    // closed() {
    //     this.visible = false;
    // }

    // async loadBuscarPorTelefone() {
    //     this.situacao = "";
    //     try {
    //         this.clickLoad = false;
    //         let filtroRow = [];
    //         filtroRow.push(new Filtro(FiltroConst.CLIENTE_PESQUISA_TELEFONE, this.foneClick.toString()));
    //         console.log('filtroRow', filtroRow);
            
    //         let res = await this._clienteService.listar(filtroRow);
    //         if (AmfUtil.validarResponse(res)) {
    //             this.buscarPorTelefone = res.data.body;
    //             console.log('this.buscarPorTelefone', this.buscarPorTelefone);
                
    //             this.clickLoad = true;
    //         }
    //     } catch (e: any) {
    //         console.error(e);
    //         this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
            
    //     }
    // }

    // async loadTecnicos() {
    //     try {
    //         let filtroTecnico = [new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, '')]
    //         let res = await this._tabVen.listarAtivo(filtroTecnico);
    //         if (AmfUtil.validarResponse(res)) {
    //             this.listaTecnicos = res.data.body;
    //             this.listaTecnicosSelectOptions = this.listaTecnicos.map(tecnico => new Option(`${tecnico.codigo} - ${tecnico.nome}`, tecnico.codigo));
    //         }
    //     } catch (e: any) {
    //         this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    //     }
    // }

    // async loadCategorias() {
    //     try {
    //         let res = await this._listarCategorias.listar_categorias();
    //         if (AmfUtil.validarResponse(res)) {
    //             this.listaCategorias = res.data.body.DADOS;
    //             this.listaCategoriasOption = this.listaCategorias.map(categoria => new Option(`${categoria.codigo} - ${categoria.descricao}`, categoria.codigo));
    //         }
    //     } catch (e: any) {
    //         this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    //     }
    // }

    // async loadHistoricoOrdemServico(id: number) {
    //     this.historicoOs = "";
    //     this.listaHistorico = null;
    //     try {
    //         let res = await this._ticketHistorico.localizarHistorico(id);
    //         if (AmfUtil.validarResponse(res)) {
    //             this.listaHistorico = res.data.body;
    //             this.historicoOs = this.listaHistorico?.fkIdCodord.toString() || "";
    //         }
    //     } catch (e: any) {
    //         this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    //     }
    // }

    // filtroCampo(campo: string) {
    //     console.log('campo', campo);
        
    //     this.cleanForm();
    //     switch (true) {
    //         case campo == 'clienteSgs': {
    //             this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CODIGO_SGS;
    //             this.modalListagem.textoFiltro = this.formulario.controls['clienteSgs'].value;
    //             break;
    //         }
    //         case campo == 'cadCli': {
    //             // this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CODIGO;
    //             // this.modalListagem.textoFiltro = this.formulario.controls.cadCli.value;
    //             break;
    //         }
    //         case campo == 'fantasia': {
    //             this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_NOME_FANTASIA;
    //             this.modalListagem.textoFiltro = this.formulario.controls['fantasia'].value;
    //             break;
    //         }
    //         case campo == 'nome': {
    //             // this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_RAZAO_SOCIAL;
    //             // this.modalListagem.textoFiltro = this.formulario.controls.nome.value;
    //             break;
    //         }
    //         case campo == 'cnpjClienteSG': {
    //             // this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CNPJ_CPF;
    //             // this.modalListagem.textoFiltro = this.formulario.controls.cnpjClienteSG.value.replaceAll('/', '').replaceAll('-', '').replaceAll('.', '');
    //             break;
    //         }
    //     }
    //     this.modalListagem.loadClienteService();
    //     this.modalListagem.open();
    // }

    // mudarCategoriaComMotivo(event: any) {
    //     let compararCategoria = Number(event);
    //     if (compararCategoria == 3 || compararCategoria == 4 ||
    //         compararCategoria == 27 || compararCategoria == 29) {
    //         this.categoriaComMotivo = true;
    //     } else {
    //         this.categoriaComMotivo = false;
    //     }
    // }

    // mudarTipoAtendimento(event: any) {
    //     if (event == this.tipoDeAtendimento[5].value) {
    //         this.tipoAtendimentoRetornoProgramado = true;
    //     } else {
    //         this.tipoAtendimentoRetornoProgramado = false;
    //     }

    //     if (event == this.tipoDeAtendimento[4].value || event == this.tipoDeAtendimento[5].value) {
    //         this.formulario.controls['descricaoOS'].setValue('RETORNAR LIGACAO -');
    //     } else {
    //         this.formulario.controls['descricaoOS'].setValue('');
    //     }
    // }

    // onDateChange() {
    //     if (this.formulario.controls['tecData'].value < this.dataAtual) {
    //         this.formulario.controls['tecData'].setValue('');
    //         this._alertService.messageV2('Data Inválida',
    //             'Data de retorno menor que a data atual', 'warning', 'ok')
    //     }
    // }

}
