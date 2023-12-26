import { Router } from '@angular/router';
import { Usuario } from 'src/app/model/web/usuario';
import { ControleVisitaService } from 'src/app/service/web/controle-visita.service';
import { ControleVisita } from 'src/app/model/web/controle-visita';
import { Component, OnInit, ViewChild } from '@angular/core';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { TableUtil } from 'src/app/util/table-util';
import { NovoControleVisitaComponent } from '../novo-controle-visita/novo-controle-visita.component';
import { NotificationConst } from 'src/app/const/notification-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { HttpClient } from '@angular/common/http';
import { ExportaGrid } from 'src/app/util/exporta-gid';
import { environment } from 'src/environments/environment';
import { DateField } from 'src/app/util/date-field-util';
import { AlertConst } from 'src/app/const/alert-const';
import { AmfUtil } from 'src/app/util/amf-util';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { UsuarioFiltroService } from 'src/app/service/web/usuario-filtro.service';
import { RedirectRelatorio } from 'src/app/service/util/redirect-relatorio';
import { visitAll } from '@angular/compiler';
import { HomeComponent } from 'src/app/component/home/home.component';

@Component({
  selector: 'app-controle-visitas',
  templateUrl: './controle-visitas.component.html',
  styleUrls: ['./controle-visitas.component.scss']
})
export class ControleVisitasComponent {

  colunas: any[] = [
    { idx: 0, id: "codigo", width: 80, header: "Código visita", field: "id", tipo: "inteiro", visivel: true },
    { idx: 1, id: "cpfCnpj", width: 120, header: "CNPJ/CPF", field: "cpfCnpj", tipo: "inteiro" },
    { idx: 2, id: "dataCadastro", width: 150, header: "Data inclusão", field: "dataCadastro", tipo: "data", dataHora: true },
    { idx: 3, id: "dataVisita", width: 100, header: "Data visita", field: "dataVisita", tipo: "data", visivel: true, data: true },
    { idx: 4, id: "contato", width: 100, header: "Contato", field: "contato", tipo: "string", visivel: true },
    { idx: 5, id: "assunto", width: 250, header: "Assunto", field: "assunto", tipo: "string" },
    { idx: 6, id: "nomeTipoVisita", width: 170, header: "Tipo", field: "nomeTipoVisita", tipo: "string", visivel: true },
    { idx: 7, id: "descricao", width: 350, header: "Descrição", field: "descricao", tipo: "string" },
    { idx: 8, id: "nomeUsuario", width: 220, header: "Usuário", field: "nomeUsuario", tipo: "string", visivel: true },
    { idx: 9, id: "nomeEmpresa", width: 220, header: "Empresa", field: "nomeEmpresa", tipo: "string" },
    { idx: 10, id: "horarioInicio", width: 85, header: "Horario inicial", field: "horarioInicio", tipo: "string" },
    { idx: 11, id: "horarioFinal", width: 80, header: "Horario final", field: "horarioFinal", tipo: "string" },
    { idx: 12, id: "tarefas", width: 300, header: "Tarefas", field: "tarefas", tipo: "string" },
    { idx: 13, id: "pendencias", width: 300, header: "Pendencias", field: "pendencias", tipo: "string" },
    { idx: 14, id: "dataProximaVisita", width: 110, header: "Data próx. visita", field: "dataProximaVisita", tipo: "data", data: true },
    { idx: 15, id: "nomeFantasiaCliente", width: 250, header: "Nome cliente", field: "nomeFantasiaCliente", tipo: "string", visivel: true },
    { idx: 16, id: "email", width: 200, header: "E-mail", field: "email", tipo: "string" },
    { idx: 17, id: "fkIdOrdemServico", width: 80, header: "Ordem de serviço", field: "fkIdOrdemServico", tipo: "inteiro" }
  ];

  _cmbFiltrarPor = [
    { value: FiltroConst.CONTROLE_VISITA_NOME_FANTASIA, label: 'Nome fantasia' },
    { value: FiltroConst.CONTROLE_VISITA_CNPJ, label: 'CNPJ cliente' },
    { value: FiltroConst.CONTROLE_VISITA_EMAIL, label: 'E-mail cliente' },
    { value: FiltroConst.CONTROLE_VISITA_ID, label: 'Código visita' },
    { value: FiltroConst.CONTROLE_VISITA_CONTATO, label: 'Nome contato' },
    { value: FiltroConst.CONTROLE_VISITA_ASSUNTO, label: 'Assunto' },
    { value: FiltroConst.CONTROLE_VISITA_DESCRICAO, label: 'Descrição' },
    { value: FiltroConst.CONTROLE_VISITA_NOME_TIPO, label: 'Tipo' },
    { value: FiltroConst.CONTROLE_VISITA_NOME_USUARIO, label: 'Usuário' }];

  filtros: any[] = [];
  _gdControleVisita = new Array<ControleVisita>();
  filtrosListagem = new Array();

  FILTRO_1 = 0;
  FILTRO_2 = 1;
  FILTRO_DE = 2;
  FILTRO_ATE = 3;

  usuario = new Usuario;

  expandirConfigColuna = false;
  carregando = false;
  visible = false;
  marcarTodos = false;
  salvarFiltroSelecionado = false;

  controleVisitaExcluirOutros = false;
  controleVisitaListarOutros = false;



  cmbFiltrarPor = "";
  dtDataDe = "";
  dtDataAte = "";
  txtProcurarPor = "";
  tipoFiltroSelecionado = "";
  valorFiltroSelecionado = "";

  constructor(private _controleVisitaService: ControleVisitaService,
    private _usuarioStorageService: UsuarioStorageService,
    private _alertService: AlertService,
    private _notificationService: NotificationService,
    private _usuarioFiltroService: UsuarioFiltroService,
    private _homeComponet: HomeComponent) {
    this.usuario = this._usuarioStorageService.get();
    this.filtrosListagem = this.usuario.filtros;
  }

  open() {
    this.visible = true;
    this.filtros = [
      { field: '', value: '' },
      { field: '', value: '' },
      { field: FiltroConst.CONTROLE_VISITA_DATA_DE, value: '' },
      { field: FiltroConst.CONTROLE_VISITA_DATA_ATE, value: '' }
    ]

    this.usuario.permissoes.forEach(usuarioPermissao => {
      if (usuarioPermissao.permissao.rotina == "ControleDeVisita") {
        if (usuarioPermissao.excluirOutros == "S") {
          this.controleVisitaExcluirOutros = true;
        }
        if (usuarioPermissao.listarOutros == "S") {
          this.controleVisitaListarOutros = true;
        }
      }
    });

    this.selecionarFiltroDoUsuario();

  }

  excluirRegistro(row: any) {
    if (this.controleVisitaExcluirOutros) {
      this._alertService.questionYesNo(AlertConst.TITLE_WARNING, "Deseja excluir o Controle de Visita " + row.id + "?", () => this.excluirVisita(row.id), () => this)
    }
  }

  private async excluirVisita(id: number) {
    try {
      let res = await this._controleVisitaService.excluir(id);
      if (AmfUtil.validarResponse(res)) {
        this.listar();
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);
    }
  }

  async listar() {
    let filtros = new Array();

    this.tipoFiltroSelecionado = "";
    this.valorFiltroSelecionado = "";

    if (!this.controleVisitaListarOutros) {
      filtros.push(new Filtro(FiltroConst.CONTROLE_VISITA_FKIDUSUARIO_LOGADO, this.usuario.id.toString()));
    }

    if (this.txtProcurarPor != "") {
      filtros.push(new Filtro(this.cmbFiltrarPor, this.txtProcurarPor));
      this.tipoFiltroSelecionado = this.cmbFiltrarPor;
      this.valorFiltroSelecionado = this.txtProcurarPor;
    }

    if (this.dtDataDe != "") {
      filtros.push(new Filtro(FiltroConst.CONTROLE_VISITA_DATA_DE, DateField.dateFormat("YYYY-MM-DD", this.dtDataDe)));
    }

    if (this.dtDataAte != "") {
      filtros.push(new Filtro(FiltroConst.CONTROLE_VISITA_DATA_ATE, DateField.dateFormat("YYYY-MM-DD", this.dtDataAte)));
    }
    
    try {
      this.carregando = true;
      let res = await this._controleVisitaService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._gdControleVisita = Object.assign(new Array(), res.data.body);
        this.marcarTodos = false;
        if (this._gdControleVisita != null) {
          this._gdControleVisita.forEach(visita => {
            visita.impresaoCheck = true;
          });
          this.marcarTodos = true
        }

        if (this.salvarFiltroSelecionado) {
          let usuarioFiltro = new UsuarioFiltro()
          usuarioFiltro.fkIdWebUsuario = this.usuario.id;
          usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_CONTROLE_VISITA;
          usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR;
          usuarioFiltro.valorFiltro = this.tipoFiltroSelecionado + UsuarioFiltro.SEPARADOR_VALORES + this.valorFiltroSelecionado;

          this.salvarFiltro(usuarioFiltro);
        }
      }
      this.carregando = false;
    } catch (error: any) {
      console.error(error);
      this.carregando = false;
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);
    }

  }

  private async salvarFiltro(usuarioFiltro: UsuarioFiltro) {
    try {
      let res = await this._usuarioFiltroService.salvar(usuarioFiltro);

      if (AmfUtil.validarResponse(res)) {
        let filtros = new Array();
        filtros.push(new Filtro(FiltroConst.USUARIO_FILTRO_ID_USUARIO, this.usuario.id.toString()))

        this.listarFiltro(filtros)
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarFiltro(filtros: any[]) {
    try {
      let res = await this._usuarioFiltroService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.usuario.filtros = Object.assign(new Array(), res.data.body);
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);
    }
  }

  private selecionarFiltroPadraoDoUsuario() {
    if (this.usuario.filtros.length > 0) {
      this.usuario.filtros.forEach(usuarioFiltro => {
        if (usuarioFiltro.nomeTela == UsuarioFiltro.TELA_LISTAGEM_CONTROLE_VISITA) {
          if (usuarioFiltro.nomeFiltro == UsuarioFiltro.FILTRAR_POR) {
            this.cmbFiltrarPor = usuarioFiltro.valorSelecionado;
            this.txtProcurarPor = usuarioFiltro.valorFiltro;
          }
        }
      });
    }
  }

  private selecionarFiltroDoUsuario() {

    //parou aqui. não esta carregando os filtros/ não esta salvando para ser carregado
    console.log('this.filtrosListagem', this.filtrosListagem);
    
    this.filtrosListagem.forEach(usuarioFiltro => {
      if (usuarioFiltro.nomeTela == UsuarioFiltro.TELA_LISTAGEM_CONTROLE_VISITA) {
        console.log('usuarioFiltro.nomeTela ', usuarioFiltro.nomeTela);
        
        if (usuarioFiltro.nomeFiltro == UsuarioFiltro.FILTRAR_POR) {
          console.log(usuarioFiltro);
          console.log(usuarioFiltro);

          this.cmbFiltrarPor = usuarioFiltro.valorSelecionado;
          this.txtProcurarPor = usuarioFiltro.valorFiltro;
        }
      }
    });
  }

  async alterarRegistro(row: any) {
    this._homeComponet.openControleVisita(row.id);
  }

  async visualizaRegistro(row: any) {
    this._homeComponet.openControleVisita(row.id, true);
  }

  novoControleVisita() {

  }

  imprimirRegistro(row: any) {
    let link = RedirectRelatorio.getEmpresa() + "/relatorio/RelatorioControleVisita.php?id=" + row.id;
    window.open(link);
  }

  novaPesquisaControleVisita() {

  }

  image1_click() {
    if (this.expandirConfigColuna) {
      this.expandirConfigColuna = false;
    } else {
      this.expandirConfigColuna = true;
    }
  }

  marcarTodosCheck() {
    if (this.marcarTodos) {
      this.marcarTodos = false;
      this._gdControleVisita.forEach(linha => {
        linha.impresaoCheck = false;
      });

    } else {
      this.marcarTodos = true;
      this._gdControleVisita.forEach(linha => {
        linha.impresaoCheck = true;
      });
    }
  }

  setVisivel(id: string) {
    this.colunas.forEach(coluna => {
      if (coluna.id == id) {
        coluna.visivel ? coluna.visivel = false : coluna.visivel = true;
      }
    });
  }

  getValue(obj: any, field: string): string {
    if (!field.indexOf("."))
      return field

    const properties = field.split('.');
    return properties.reduce((prev, curr) => prev ? prev[curr] : undefined, obj);
  }

  chkMarcar_change(row: any) {
    this._gdControleVisita.forEach(linha => {
      if (linha.id == row.id) {
        if (linha.impresaoCheck) {
          linha.impresaoCheck = false;
          this.marcarTodos = false;
        } else {
          linha.impresaoCheck = true;
        }
      }
    });
    this.verificaMarcarTodos();
  }


  private verificaMarcarTodos() {
    if (this._gdControleVisita.find(os => !os.impresaoCheck)) {
      this.marcarTodos = false;
      return;
    }
    this.marcarTodos = true;
  }

  imprimeControleVisitaSelecionadas() {
    let listaOSImpressao = new Array()
    if (this._gdControleVisita.length > 0) {
      if (this._gdControleVisita.find(visita => visita.impresaoCheck == true)) {

        this._gdControleVisita.forEach(visita => {
          if (visita.impresaoCheck) {
            listaOSImpressao.push(visita.id)
          }
        });
        let link = RedirectRelatorio.getEmpresa() + "/relatorio/RelatorioControleVisita.php?id=" + listaOSImpressao;
        window.open(link);
      } else {
        this._notificationService.warning(AlertConst.TITLE_WARNING, "Selecione ao menos uma O.S para Imprimir")
      }
    }
  }


  closed() {
    this.visible = false;
  }

  exportarListagemParaXLS() {
    let colunaSelecionada: Array<any> = Array();
    let arrayDados: Array<any> = new Array();
    let i = 0;

    this.colunas.forEach(coluna => {
      if (coluna.visivel) {
        colunaSelecionada.push(coluna);
      }
    });

    this._gdControleVisita.forEach(dados => {
      let row = "";
      this.colunas.forEach(coluna => {
        if (coluna.visivel) {
          row += this.getValue(dados, coluna.field) + "#|#"
        }
      })
      arrayDados.push(row)
    });

    ExportaGrid.exportarListagemParaXLS(colunaSelecionada, arrayDados, "ControleVisita.xls", "Controles de Visitas");

  }
}
