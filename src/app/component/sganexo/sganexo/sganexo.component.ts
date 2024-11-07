import { PesquisaFinalizacaoImplantacaoAnexo } from 'src/app/model/web/pesquisa-finalizacao-implantacao-anexo';
import { PesquisaFinalizacaoImplantacaoAnexoService } from 'src/app/service/web/pesquisa-finalizacao-implantacao-anexo.service';
import { OrdemServicoAnexo } from './../../../model/web/ordem-servico-anexo';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { PesquisaChecklistValidacaoVendaAnexo } from './../../../model/web/pesquisa-checklist-validacao-venda-anexo';
import { ServiceConst } from './../../../const/service-const';
import { PesquisaChecklistValidacaoVendaAnexoService } from './../../../service/web/pesquisa-checklist-validacao-venda-anexo.service';
import { AlertService } from './../../../service/shared/alert.service';
import { environment } from './../../../../environments/environment';
import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild,
} from '@angular/core';

import { VisualizarImagemComponent } from './modal/visualizar-imagem/visualizar-imagem.component';
import { RenomearAnexoComponent } from './modal/renomear-anexo/renomear-anexo.component';
import { OrdemServicoAnexoService } from 'src/app/service/web/ordem-servico-anexo.service';
import { PesquisaMotivoInativacaoAnexo } from 'src/app/model/web/pesquisa-motivo-inativacao-anexo';
import { PesquisaMotivoInativacaoAnexoService } from 'src/app/service/web/pesquisa-motivo-inativacao-anexo.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { AmfUtil } from 'src/app/util/amf-util';
import { Arquivo } from '../../../model/web/arquivo';
import { TicketAnexoService } from 'src/app/service/web/ticket_anexos_service';
import { DateField } from 'src/app/util/date-field-util';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

class ImageSnippet {
  constructor(public src: string, public file: File) {}
}

@Component({
  selector: 'app-sganexo',
  templateUrl: './sganexo.component.html',
  styleUrls: ['./sganexo.component.scss'],
})
export class SganexoComponent {
  @ViewChild('modalVisualizarImagem')
  modalVisualizarImagem!: VisualizarImagemComponent;
  @ViewChild('modalRenomearAnexo') modalRenomearAnexo!: RenomearAnexoComponent;

  base64: string = '';

  @Input() serviceEntidade: ServiceConst = new ServiceConst();

  @Input() diretorio: string = '';

  @Input() entidadeAnexo: any;

  @Input() tipoFiltro: string = '';

  @Input() valorFiltro: any;

  @Input() visivel: boolean = false;

  @Input() tipoAnexoOS: string = '';

  @Output() rowsAnexo = new EventEmitter();

  @Input() _rows_anexo = new Array();

  @Input() releaseNotes: boolean = false;

  @Input() envioEmail: boolean = false;

  @Input() height: number = 8;

  service: any;
  model: any;
  isModalOpen: boolean = false;

  private static MEGABYTE: number = 1048576;

  _gdAnexos = new Array<OrdemServicoAnexo>();
  anexosComArquivos = new Array();
  diretorioBaixarTodos: string = '';
  dataAtualFormatada: string = '';
  caminhoAnexoLocal = new Array();

  columns = [{ prop: 'data' }, { name: 'nome' }, { name: 'ext' }];

  constructor(
    public _alertService: AlertService,
    private _notificacaoService: NotificationService,
    private _pesquisaChecklistValidacaoVendaAnexoService: PesquisaChecklistValidacaoVendaAnexoService,
    private _ordemServicoAnexoService: OrdemServicoAnexoService,
    private _ticketAnexoService: TicketAnexoService,
    private _pesquisaFinalizacaoImplantacaoAnexoService: PesquisaFinalizacaoImplantacaoAnexoService,
    private _pesquisaMotivoInativacaoAnexoService: PesquisaMotivoInativacaoAnexoService,
    private _cardManagerService: CardmanagerService
  ) {}

  open(valor: any) {
    this.valorFiltro = valor;
  }

  closeModal() {
    this.modalVisualizarImagem.onClose();
    this.modalRenomearAnexo.onClose();
  }

  setarServiceeModel() {
    switch (this.serviceEntidade) {
      case 'web.PesquisaChecklistValidacaoVendaAnexoService':
        this.service = this._pesquisaChecklistValidacaoVendaAnexoService;
        this.model = new PesquisaChecklistValidacaoVendaAnexo();
        break;
      case 'web.OrdemServicoAnexoService':
        this.service = this._ordemServicoAnexoService;
        this.model = new OrdemServicoAnexo();
        break;
      case 'web.TicketAnexoService':
        this.service = this._ticketAnexoService;
        this.model = new OrdemServicoAnexo();
        break;
      case 'web.PesquisaFinalizacaoImplantacaoAnexoService':
        this.service = this._pesquisaFinalizacaoImplantacaoAnexoService;
        this.model = new PesquisaFinalizacaoImplantacaoAnexo();
        break;
      case 'web.PesquisaMotivoInativacaoAnexoService':
        this.service = this._pesquisaMotivoInativacaoAnexoService;
        this.model = new PesquisaMotivoInativacaoAnexo();
        break;
    }
  }

  // ADICIONAR

  async validarAnexo(event: any) {
    await this.setarServiceeModel();
    let arquivos: File[] = Array.from(event.target.files);
    arquivos.forEach((arquivo: File) => {
      let file = arquivo;
      let type = file.name.slice(file.name.lastIndexOf('.'));
      if (arquivo) {
        if (type.toLowerCase() != '.pdf' && this.releaseNotes) {
          this._notificacaoService.error(
            'Atenção',
            'Somente arquivos PDF podem ser anexados'
          );
          return;
        }
        if (this.releaseNotes && this._rows_anexo.length == 1) {
          this._notificacaoService.error(
            'Atenção',
            'Apenas 1 arquivo pode ser anexado'
          );
          return;
        }
        if (arquivo.size > 5 * SganexoComponent.MEGABYTE) {
          this._alertService.message(
            'Atenção',
            'O tamanho maximo do arquivo para upload é de 5MB.'
          );
        } else {
          this.uploadImagem(arquivo, event);
        }
      } else {
        return;
      }
    });
  }

  async uploadImagem(arquivo: File, event: any) {
    const file: File = arquivo;
    const reader = new FileReader();
    let base64;
    reader.addEventListener('load', async (dados: any) => {
      base64 = new ImageSnippet(dados.target.result, file);
      this.base64 = base64.src.split(',')[1];
      await this.adicionarAnexo(arquivo, event);
    });

    reader.readAsDataURL(file);
  }

  async adicionarAnexo(arq: File, event: any) {
      let arquivo = new Arquivo();
      let file = arq;
      let type = file.name.slice(file.name.lastIndexOf("."));
      switch (type.toLowerCase()) {
        case '.jpg':
        case '.jpeg':
        case '.png':
        case '.gif':
        case '.pdf':
        case '.txt':
        case '.prn':
        case '.bmp':
        case '.json':
        case '.zip':
        case '.mp4':
        case '.pfx':
        case '.mp3':
        case '.xlsx':
        case '.xml':
          break;
        default:
          this._alertService.message("Erro", "Formato não suportado");
          return;
      }
      let dataAtual = new Date()
      this.model;
      this.valorFiltro = this.valorFiltro ? this.valorFiltro : 0;
      this.model.fkIdOrigem = this.valorFiltro.toString();
      this.model.fkIdWebOrdemServico = this.valorFiltro.toString();
      this.model.nome = FunctionsUtil.slugify(file.name.slice(0, file.name.lastIndexOf("."))).toString();
      this.model.tipo = type.toLowerCase();
      this.model.data = DateField.dateToString(dataAtual, "yyyy-mm-dd") + " " + dataAtual.getHours() + ":" + dataAtual.getMinutes() + ":" + dataAtual.getSeconds()
      this.model.id = 0;

    arquivo.diretorio = '../../' + this.diretorio + this.valorFiltro.toString();
    arquivo.arquivo = this.base64;
    arquivo.nome = FunctionsUtil.slugify(
      file.name.replace(type.toLowerCase(), type.toLowerCase())
    ).toString();
    arquivo.nomePasta = this.valorFiltro.toString();
    if (this.releaseNotes) {
      this.model.setTipoAnexoGenerico = 'R';
    }
    let fileAnexoModel = [];
    this.model.arquivo = arquivo;
    fileAnexoModel.push(this.model);
    this._rows_anexo.push(this.model);
    try {
      this.rowsAnexo.emit(this._rows_anexo);
      this.salvarAnexo(fileAnexoModel);
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  // EXCLUIR

  async excluirAnexo(row: any) {
    await this._alertService.questionYesNo(
      'Atenção',
      'Deseja excluir o anexo ' + row.nome + ' ?',
      () => this.excluirAnexoConfirmado(row),
      () => this
    );
  }

  async excluirAnexoConfirmado(row: any) {
    this.setarServiceeModel();
    try {
      if (row.id != 0) {
        let index = this._rows_anexo.indexOf(row);
        this._rows_anexo.splice(index, 1);
        await this.service.excluir(row.id);
        return;
      }
      let index = this._rows_anexo.indexOf(row);
      this._rows_anexo.splice(index, 1);
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  // SALVA ANEXO

  async salvarAnexo(anexo: any) {
    this.setarServiceeModel();
    try {
      await this.service.salvar(anexo, this.releaseNotes);
      this.listarAnexos();
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  public async listarAnexos() {
    this._rows_anexo = [];
    let idsAnexos = new Array<Filtro>();
    idsAnexos.push(new Filtro(this.tipoFiltro, this.valorFiltro.toString()));

    try {
      let res = await this._ordemServicoAnexoService.listar(idsAnexos);
      if (AmfUtil.validarResponse(res)) {
        this._rows_anexo = Object.assign(res.data.body);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  // EXIBE OU FAZ DOWNLOAD DE UM ANEXO

  async fazerDownload(caminho: RequestInfo, nome: string) {
    fetch(caminho)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = nome;
        link.click();
      })
      .catch(console.error);
  }

  buscarAnexos(row: any, download: boolean) {
    if (download) {
      this.fazerDownload(
        environment.urlAnexo +
          this.diretorio +
          this.valorFiltro +
          '/' +
          row.nome +
          row.tipo,
        row.nome + row.tipo
      );
    } else {
      if (row) {
        switch (row.tipo.toLowerCase()) {
          case '.jpg':
          case '.jpeg':
          case '.png':
          case '.gif':
            this.modalVisualizarImagem.open(
              row,
              this.diretorio,
              this.valorFiltro,
              true,
              this._rows_anexo
            );
            this.isModalOpen = true;
            break;
          case '.pdf':
          case '.txt':
          case '.prn':
          case '.bmp':
          case '.json':
          case '.mp4':
          case '.zip':
          case '.pfx':
          case '.mp3':
          case '.xlsx':
          case '.xml':
            if (row.id != 0) {
              window.open(
                environment.urlAnexo +
                  this.diretorio +
                  this.valorFiltro +
                  '/' +
                  row.nome +
                  row.tipo,
                row.nome + row.tipo
              );
            } else {
              this.modalVisualizarImagem.open(
                row,
                this.diretorio,
                this.valorFiltro,
                false,
                this._rows_anexo
              );
              this.isModalOpen = true;
            }
        }
      }
    }
  }

  abreAnexo(row: any) {
    if (row.id != 0) {
      window.open(
        environment.urlAnexo +
          this.diretorio +
          this.valorFiltro +
          '/' +
          row.nome +
          row.tipo
      );
    }
  }

  //Editar

  renomearAnexo(row: any) {
    this.setarServiceeModel();
    let nomeUtilizados = new Array();
    let rowAnexoRenomear = '';

    this._rows_anexo.forEach((anexo) => {
      if (anexo.nome == row.nome && anexo.id == row.id) {
        rowAnexoRenomear = anexo;
        nomeUtilizados.push(anexo.nome);

        this.isModalOpen = true;
        this.modalRenomearAnexo.open(
          row,
          nomeUtilizados,
          this.service,
          (novoNome: string) => {
            if (novoNome) {
              anexo.nome = novoNome;
              this.modalRenomearAnexo.onClose();
            } else {
              this._alertService.message(
                'Atenção',
                'não foi possivel renomear o arquivo ' + nomeUtilizados + ' !'
              );
              this.modalRenomearAnexo.onClose();
            }
          }
        );
      }
    });
  }
  //Zip

  async downloadAnexosZip() {
    this.setarServiceeModel();
    let filtros = new Array();
    filtros.push(new Filtro(this.tipoFiltro, this.valorFiltro.toString()));
    try {
      let res = await this.service.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.anexosComArquivos = res.data.body;
        this.anexosComArquivos = this.carregaDadosGridAnexos(
          this.anexosComArquivos
        );

        this._alertService.questionYesNo(
          NotificationConst.TITLE_WARNING,
          'Deseja fazer o download do(s) arquivo(s) no formato .zip?',
          () => this.downloadAnexoZip(),
          () => this
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  async downloadAnexoZip() {
    try {
      let res = await this.service.baixarTodosAnexos(
        this.diretorio,
        this.valorFiltro
      );

      if (AmfUtil.validarResponse(res)) {
        const link = document.createElement('a');
        link.href =
          environment.urlAnexo + this.diretorio + this.valorFiltro + '.zip';
        link.download = this.valorFiltro + '.zip';
        link.click();

        await this.service.deletarAnexoZip(this.diretorio, this.valorFiltro);
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  carregaDadosGridAnexos(array: any[]) {
    for (let i: number = 0; i < array.length; i++) {
      if (array[i].tipoAnexo == 'R') {
        array.splice(i);
        i--;
      }
    }

    return array;
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {
    if (this.isModalOpen && event.key === 'Escape') {
      event.preventDefault();
      this.closeModal();
      console.log('Fechando modal anexos');
      return;
    }
  }
}
