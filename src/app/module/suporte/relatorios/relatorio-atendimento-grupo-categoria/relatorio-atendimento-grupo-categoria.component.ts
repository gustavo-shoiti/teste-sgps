import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { RelatorioSuporteService } from '../shared/relatorio-suporte.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-relatorio-atendimento-grupo-categoria',
  templateUrl: './relatorio-atendimento-grupo-categoria.component.html',
  styleUrls: ['./relatorio-atendimento-grupo-categoria.component.scss']
})
export class RelatorioAtendimentoGrupoCategoriaComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;
  
  _cmbOrdecao = [
    { value: 'tecnico asc', texto: 'Tecnico' },
    { value: 'codord desc', texto: 'N° de O.S' },
    { value: 'atendimento desc', texto: 'Atendimento' },
    { value: 'telefone desc', texto: 'Telefone' },
    { value: 'webChat desc', texto: 'Webchat' },
    { value: 'suporteRemoto desc', texto: 'Suporte Remoto' },
    { value: 'retorno desc', texto: 'Retorno' },
    { value: 'retornoProgramado desc', texto: 'Retorno Programado' }
  ];

  cmbOrdenacao: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  _cmbUsuario: any[] = [];
  _cmbDepartamento: any[] = [];
  cmbDepartamento: string = '';
  _parametroDepartamento: any[] = []; 
  idAgendamentos: string = '';
  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
    private _alertService: AlertService
  ) {}

  open() {
    this.modal.show();
    this.carregarDepartamentos();

  }

  closed() {
    this.modal.hide();
  }

  private async carregarDepartamentos() {
    this._cmbDepartamento = await this._relatorioSuporteService.listarDepartamentos('nome', 'id');
  }

  public async carregarParametros() {
    const filtro = new Array(new Filtro(FiltroConst.PARAMETRO_DEPARTAMENTO_FK_ID_DEPARTAMENTO, this.cmbDepartamento));
    console.log(this.cmbDepartamento);
    this._parametroDepartamento = await this._relatorioSuporteService.listarParametros(filtro);
    console.log('valor', this._parametroDepartamento)
  }

  public async cmbDepartamentoChange() {
    if (!this.cmbDepartamento) {
      return;
    }
    await this.carregarParametros();
    console.log('passou')
    const arrayAgendamentos: string[] = [];
    this._parametroDepartamento.forEach( 
      (item: HTMLOptionElement) => {
      if (
        item.label == "idAgendamentoAtendimento" || 
        item.label == "idAgendamentoAjudaSuporte" || 
        item.label == "idAgendamentoAtualizacao"
      ) {
        console.log('itemValor', item.value)
        arrayAgendamentos.push(item.value);
  }});

    this.idAgendamentos = arrayAgendamentos ? arrayAgendamentos.join(",") : "";
    console.log(this.idAgendamentos);
  }

  gerarRelatorio() { 
    const datas = this._relatorioSuporteService.obterDatasDoInput(this.dtDataDe, this.dtDataAte)
    const link: String = `/relatorio/RelatorioAtendimentoPorGrupoDeCategoria.php?departamento=${this.cmbDepartamento}&ordenacaoValue=${this.cmbOrdenacao}&OrdenacaoTexto=Tecnico&dataDe=${datas?.dataDeFormatada}&dataAte=${datas?.dataAteFormatada}&idAgendamentoAtendimento=${this.idAgendamentos}`;
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
    
  }
}
