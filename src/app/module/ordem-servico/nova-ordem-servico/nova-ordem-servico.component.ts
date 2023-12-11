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

@Component({
    selector: 'app-nova-ordem-servico',
    templateUrl: './nova-ordem-servico.component.html',
    styleUrls: ['./nova-ordem-servico.component.scss']
})

export class NovaOrdemServicoComponent {

    @Input() showOnInit: boolean = true;
    @ViewChild('modalListagem') modalListagem!: ModalListagemClientePesquisaComponent;

    _cliente: Cliente = new Cliente();
    formulario!: FormGroup;
    _usuario = new Usuario;
    _usuarioAcao: UsuarioAcao[] = [];
    listaHistorico: TicketHistorico | null = new TicketHistorico();
    dataAtual = new Date();
    ordemServico: OrdemServico = new OrdemServico();

    ultimaOSAberta: any;
    clienteLigacao: any;

    foneClick = new Array();
    buscarPorTelefone: Array<any> = [];
    listaTecnicos = new Array();
    listaTecnicosSelectOptions = new Array;
    listaCategorias = new Array();
    listaCategoriasOption = new Array();
    
    tipoDeAtendimento: Option[] = [
        { value: "nenhum", label: "Nenhum" },
        { value: "telefone", label: "Telefone" },
        { value: "webChat", label: "WebChat" },
        { value: "suporteRemoto", label: "Suporte Remoto" },
        { value: "retorno", label: "Retorno" },
        { value: "retornoProgramado", label: "Retorno Programado" },
        { value: "whatsapp", label: "Whatsapp" },

    ];
    
    tecnicoSelecionado: string = "";
    historicoOs: string = '';
    contatoParceiro: string = "N";
    titulo: string = "";
    situacao: string = "";

    screenHeight: number = 0;
    screenWidth: number = 0;

    categoriaComMotivo: boolean = false;
    tipoAtendimentoRetornoProgramado: boolean = false;
    visible: boolean = false;
    clickLoad: boolean = true;


    constructor(private _notificationService: NotificationService,
        private _usuarioStorage: UsuarioStorageService,
        private _ordemServicoService: OrdemServicoService,
        private _clienteLigacaoService: ClienteLigacaoService,
        private _clienteService: ClienteService,
        private _tabVen: TabVenService,
        private _listarCategorias: ListarSGPSService,
        private _ticketHistorico: TicketHistoricoService,
        private _utilitarioService: UtilitarioService,
        private _alertService: AlertService,
        private _motivoResultadoAlteracaoOSService: MotivoResultadoAlteracaoOSService,
        private _homeComponent: HomeComponent,
        private _usuarioAcaoStorageService: UsuarioAcaoStorageService) {
        this.formularioBuilder();
        this._usuario = Object.assign(new Usuario(), this._usuarioStorage.get());
        this._usuarioAcao = Object.assign(new Array(), this._usuarioAcaoStorageService.get());
    }

    async open(buscar?: any) {
        this.formularioBuilder(buscar);
        // this.OS.telaPrincipal = false;
        this.titulo = "Nova Ordem de Serviço";
        // this.modal.show();
        this.loadClienteLigacao();
        this.loadTecnicos();
        this.loadCategorias();
        this.visible = true;
    }


    async onActivate(row: any) {
        if (row.telefone) {
            this.foneClick = row.telefone.replaceAll('-', '').replaceAll('(', '').replaceAll(')', '');
            await this.loadBuscarPorTelefone();
            this.open(this.buscarPorTelefone[0]);
        }
        
    }

    async executarModar() {
        // this.OS.telaPrincipal = false;
        this._usuario = await this._usuarioStorage.get();
        this.titulo = "Nova Ordem de Serviço";
        // this.modal.show();
        this.loadClienteLigacao();
        this.loadTecnicos();
        this.loadCategorias();
    }


    onCloseModal() {
        this.resultadoPesquisa(this.modalListagem.afterBuscar);
    }

    carregarOS(os: number) {
        this.closed();
        this._homeComponent.openOrdemServico(os)
    }


    onBuscar() {
        // this.modalListagem.open();
    }

    async formularioBuilder(buscar?: any) {
        let data = await (await this._utilitarioService.dataAtual('YYYY-MM-DD')).data.body;
        this.dataAtual = data;
        this.formulario = new FormGroup({
            id: new FormControl(''),
            clienteSgs: new FormControl('', Validators.required),
            contato: new FormControl('', Validators.required),
            fantasia: new FormControl('', Validators.required),
            dataCadastro: new FormControl(data),
            nome: new FormControl('', Validators.required),
            cnpjClienteSG: new FormControl('', Validators.required),
            cadCli: new FormControl('', Validators.required),
            tecnicoResponsavel: new FormControl(''),
            distribuidor: new FormControl('', Validators.required),
            classificacao: new FormControl(''),
            produtos: new FormControl(''),
            foneComercial: new FormControl(''),
            situacao: new FormControl('A'),
            tecnico: new FormControl('', Validators.required),
            categoria: new FormControl(''),
            tipoAtendimento: new FormControl(''),
            usuarioLogado: new FormControl('', Validators.required),
            contatoParceiro: new FormControl('N'),
            descricaoOS: new FormControl(''),
            cliente: new FormControl(''),
            codigoTecnico: new FormControl(''),
            dataAberturaOs: new FormControl(data),
            motivoAlteracao: new FormControl(''),
            resultadoAlteracao: new FormControl(''),
            tecData: new FormControl(''),
            tecObservacao: new FormControl(''),
            osReclamacao: new FormControl(false)
        });

    }

    resultadoPesquisa(buscar: any){
        if (buscar) {
            this.ultimaOSAberta = 0;
            let varBuscar = buscar;
            this._cliente = varBuscar;
            this.formulario.controls['contato'].markAsTouched({});
            this.loadHistoricoOrdemServico(varBuscar.cadcli.codcli10);
            this.situacao = varBuscar.situacao;
            this.situacao == 'Inativo' ? this._alertService.messageV2("Atenção", "Esse cliente está com a situação Inativa!", "warning", "Ok") : null;
            this.formulario.controls['clienteSgs'].setValue(varBuscar.sgscli.empresa);
            this.formulario.controls['nome'].setValue(varBuscar.cadcli.razsoc10);
            this.formulario.controls['fantasia'].setValue(varBuscar.cadcli.nomefan10);
            this.formulario.controls['cnpjClienteSG'].setValue(varBuscar.cadcli.cgccpf10);
            this.formulario.controls['cadCli'].setValue(varBuscar.cadcli.codcli10);
            this.formulario.controls['tecnicoResponsavel'].setValue(varBuscar.nomeResponsavel);
            this.formulario.controls['distribuidor'].setValue(varBuscar.parceiro);
            this.formulario.controls['produtos'].setValue(varBuscar.coluna7.toString());
            this.formulario.controls['tecnico'].setValue(this._usuario.fkIdVendedor);
            this.formulario.controls['classificacao'].setValue(varBuscar.classificacao);
            this.formulario.controls['categoria'].setValue('2');
            this.formulario.controls['tipoAtendimento'].setValue('telefone');
            this.formulario.controls['descricaoOS'].setValue('');
            this.formulario.controls['cliente'].setValue(this._cliente);
            this.formulario.controls['codigoTecnico'].setValue(this._usuario.fkIdVendedor);
            this.formulario.controls['usuarioLogado'].setValue(this._usuario.fkIdVendedor);
            this.formulario.controls['osReclamacao'].setValue(false);
        }
        this.formulario.controls['tipoAtendimento'].value != '' ? null : this.formulario.controls['tipoAtendimento'].setValue('nenhum');

    }

    salvar(){
        if(this.formulario.controls['tipoAtendimento'].value){
            this.ordemServico.tipoAtendimento = this.formulario.controls['tipoAtendimento'].value;
        }else {
            this.ordemServico.tipoAtendimento = TipoAtendimento.VALOR_NENHUM;
        }

        if(this.ordemServico.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO){
            if(!this.formulario.controls['tecData'].value){
                this._alertService.message(AlertConst.TITLE_WARNING, "Existe campo invalidos!");
                this.formulario.controls['tcData'].invalid;
                return;
            }
        }



        let dataRetorno = new Date()
		let dataHoje = new Date()

        dataRetorno = new Date(this.formulario.controls['tecData'].value);
        dataHoje = this.dataAtual;

        if(dataHoje > dataRetorno){
            this._alertService.message(AlertConst.TITLE_WARNING, "Digite um horário de retorno posterior ao atual!");
            this.formulario.controls['tcData'].invalid;
            return;
        }

        this.formulario.controls['tecnico'].invalid;

        if(!FunctionsUtil.verificarAcaoUsuarioComplemento(Number(this.formulario.controls['tecnico'].value), UsuarioAcaoConst.USUARIO_PASSAR_OS, this._usuario, this._usuarioAcao )){
            this._alertService.message(AlertConst.TITLE_WARNING, "Sem permissão de transferir O.S para usuario");
            return;
        }

        if(!this._cliente || this.formulario.controls['cadCli'].value != this._cliente.cadcli.codcli10.toString()){
            this._alertService.message( AlertConst.TITLE_WARNING, "O cliente digitado no campo Cód. Cadcli é diferente do cliente carregado. Faça a pesquisa novamente!");
            return;
        }
    }

    async onSubmit() {
        let motivoResultadoAlteracaoOS = new MotivoResultadoAlteracaoOS;
        motivoResultadoAlteracaoOS.motivo = this.formulario.controls['motivoAlteracao'].value;
        motivoResultadoAlteracaoOS.resultado = this.formulario.controls['resultadoAlteracao'].value;
        this.formulario.controls['contatoParceiro'].setValue(this.contatoParceiro);
        try {

            let novaOrdemServico: OrdemServico = ObjetoUtil.novoObjetoSemReferencia(new OrdemServico(), this.formulario.value);
            novaOrdemServico.suptec.codcli = this.formulario.controls['cadCli'].value;
            novaOrdemServico.suptec.contato = this.formulario.controls['contato'].value;
            novaOrdemServico.suptec.codcat = this.formulario.controls['categoria'].value;
            novaOrdemServico.suptec.usuaber = this._usuario.login.toUpperCase().substring(0, 10);
            novaOrdemServico.suptec.descricao1 = this.formulario.controls['descricaoOS'].value;
            novaOrdemServico.protec.tecnico = this.formulario.controls['codigoTecnico'].value;
            novaOrdemServico.tipoAtendimento = this.formulario.controls['tipoAtendimento'].value;
            novaOrdemServico.usuarioLogado = Number(this._usuario.id);
            novaOrdemServico.contatoParceiro = this.contatoParceiro;
            novaOrdemServico.suptec.codcat = this.formulario.controls['osReclamacao'].value ? 6 : this.formulario.controls['categoria'].value;
            novaOrdemServico.suptec.codsitant = this.formulario.controls['tipoAtendimento'].value == this.tipoDeAtendimento[4] ? 9 : 0;
            novaOrdemServico.ultimoHistorico.dataRetornoProgramado = this.formulario.controls['tipoAtendimento'].value == 'retornoProgramado' ? this.formulario.controls['tecData'].value.slice(0, 10).toString() : null;
            novaOrdemServico.ultimoHistorico.horaRetornoProgramado = this.formulario.controls['tipoAtendimento'].value == 'retornoProgramado' ? this.formulario.controls['tecData'].value.slice(11, 16).toString() : null;
            novaOrdemServico.ultimoHistorico.observacao = this.formulario.controls['tipoAtendimento'].value == 'retornoProgramado' ? this.formulario.controls['tecObservacao'].value : null;

            await this._ordemServicoService.salvar(novaOrdemServico);
            this._notificationService.success(NotificationConst.TITLE_SUCCESS, `sua O.S foi criada!`);
            this.cleanForm();
            this.clickLoad = false;
            this.ultimaOSAberta = await this._ordemServicoService.listar([], 1);
            this.ultimaOSAberta = Number(this.ultimaOSAberta.data.body[0].id);
            motivoResultadoAlteracaoOS.fkIdOrdemServico = this.ultimaOSAberta;
            this.categoriaComMotivo ? await this._motivoResultadoAlteracaoOSService.salvar(motivoResultadoAlteracaoOS) : null;
            this.clickLoad = true;
        } catch (e: any) {
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        }
    }

    async loadClienteLigacao() {
        this.cleanForm();
        try {
            let res = await this._clienteLigacaoService.listar([]);
            if (AmfUtil.validarResponse(res)) {
                this.clienteLigacao = res.data.body;
            }
        } catch (e: any) {
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        }
    }

    cleanForm() {
        this.ultimaOSAberta = 0;
        this.situacao = "";
        this.formularioBuilder();
        this.historicoOs = "";
        this.listaHistorico = null;
    }

    closed() {
        this.visible = false;
    }

    async loadBuscarPorTelefone() {
        this.situacao = "";
        try {
            this.clickLoad = false;
            let filtroRow = [];
            filtroRow.push(new Filtro(FiltroConst.CLIENTE_PESQUISA_TELEFONE, this.foneClick.toString()));
            console.log('filtroRow', filtroRow);
            
            let res = await this._clienteService.listar(filtroRow);
            if (AmfUtil.validarResponse(res)) {
                this.buscarPorTelefone = res.data.body;
                console.log('this.buscarPorTelefone', this.buscarPorTelefone);
                
                this.clickLoad = true;
            }
        } catch (e: any) {
            console.error(e);
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
            
        }
    }

    async loadTecnicos() {
        try {
            let filtroTecnico = [new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, '')]
            let res = await this._tabVen.listarAtivo(filtroTecnico);
            if (AmfUtil.validarResponse(res)) {
                this.listaTecnicos = res.data.body;
                this.listaTecnicosSelectOptions = this.listaTecnicos.map(tecnico => new Option(`${tecnico.codigo} - ${tecnico.nome}`, tecnico.codigo));
            }
        } catch (e: any) {
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        }
    }

    async loadCategorias() {
        try {
            let res = await this._listarCategorias.listar_categorias();
            if (AmfUtil.validarResponse(res)) {
                this.listaCategorias = res.data.body.DADOS;
                this.listaCategoriasOption = this.listaCategorias.map(categoria => new Option(`${categoria.codigo} - ${categoria.descricao}`, categoria.codigo));
            }
        } catch (e: any) {
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        }
    }

    async loadHistoricoOrdemServico(id: number) {
        this.historicoOs = "";
        this.listaHistorico = null;
        try {
            let res = await this._ticketHistorico.localizarHistorico(id);
            if (AmfUtil.validarResponse(res)) {
                this.listaHistorico = res.data.body;
                this.historicoOs = this.listaHistorico?.fkIdCodord.toString() || "";
            }
        } catch (e: any) {
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
        }
    }

    filtroCampo(campo: string) {
        console.log('campo', campo);
        
        this.cleanForm();
        switch (true) {
            case campo == 'clienteSgs': {
                this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CODIGO_SGS;
                this.modalListagem.textoFiltro = this.formulario.controls['clienteSgs'].value;
                break;
            }
            case campo == 'cadCli': {
                // this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CODIGO;
                // this.modalListagem.textoFiltro = this.formulario.controls.cadCli.value;
                break;
            }
            case campo == 'fantasia': {
                this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_NOME_FANTASIA;
                this.modalListagem.textoFiltro = this.formulario.controls['fantasia'].value;
                break;
            }
            case campo == 'nome': {
                // this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_RAZAO_SOCIAL;
                // this.modalListagem.textoFiltro = this.formulario.controls.nome.value;
                break;
            }
            case campo == 'cnpjClienteSG': {
                // this.modalListagem.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CNPJ_CPF;
                // this.modalListagem.textoFiltro = this.formulario.controls.cnpjClienteSG.value.replaceAll('/', '').replaceAll('-', '').replaceAll('.', '');
                break;
            }
        }
        this.modalListagem.loadClienteService();
        this.modalListagem.open();
    }

    mudarCategoriaComMotivo(event: any) {
        let compararCategoria = Number(event);
        if (compararCategoria == 3 || compararCategoria == 4 ||
            compararCategoria == 27 || compararCategoria == 29) {
            this.categoriaComMotivo = true;
        } else {
            this.categoriaComMotivo = false;
        }
    }

    mudarTipoAtendimento(event: any) {
        if (event == this.tipoDeAtendimento[5].value) {
            this.tipoAtendimentoRetornoProgramado = true;
        } else {
            this.tipoAtendimentoRetornoProgramado = false;
        }

        if (event == this.tipoDeAtendimento[4].value || event == this.tipoDeAtendimento[5].value) {
            this.formulario.controls['descricaoOS'].setValue('RETORNAR LIGACAO -');
        } else {
            this.formulario.controls['descricaoOS'].setValue('');
        }
    }

    onDateChange() {
        if (this.formulario.controls['tecData'].value < this.dataAtual) {
            this.formulario.controls['tecData'].setValue('');
            this._alertService.messageV2('Data Inválida',
                'Data de retorno menor que a data atual', 'warning', 'ok')
        }
    }

}
