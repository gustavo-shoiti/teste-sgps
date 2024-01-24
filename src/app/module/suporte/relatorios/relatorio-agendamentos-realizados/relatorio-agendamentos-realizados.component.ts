import { Component, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { RelatorioSuporteService, WithCheck } from '../shared/relatorio-suporte.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AlertConst } from 'src/app/const/alert-const';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-relatorio-agendamentos-realizados',
  templateUrl: './relatorio-agendamentos-realizados.component.html',
  styleUrls: ['./relatorio-agendamentos-realizados.component.scss']
})
export class RelatorioAgendamentosRealizadosComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbDepartamento: HTMLOptionElement[] = [];
  cmbDepartamento: string = '';
  _cmbUsuarios: WithCheck<Option>[] = [];
  dtDataAte: string = '';
  dtDataDe: string = '';
  cmbTecnico: string = '';
  ckbMostrarAgendamentoDetalhado: boolean = false;
  marcarTodos: boolean = true;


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

  public async carregarUsuarios() {
    if (!this.cmbDepartamento) {
      this._cmbUsuarios = [];
      return;
    }
  
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.TABVEN_DEPARTAMENTO_ID, this.cmbDepartamento));
    filtro.push(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, 'null'));
    const usuarios = await this._relatorioSuporteService.listarTecnicos(filtro);

    this._cmbUsuarios = usuarios.map(item => {
      const option = new Option(item.label, item.value) as WithCheck<Option>
      option.check = true;
      return option;
    });
  }

  checkUsuarios(id: any) {
    this._relatorioSuporteService.alternarStatusCheckUsuario(id, this._cmbUsuarios);
    
    //Garente a atualização do ngModel do select para null. 
    setTimeout(() => {
      this.cmbTecnico = '';
    });
  }

  checkTodosUsuarios() {
    this._relatorioSuporteService.alternarTodosStatusCheckUsuario(this.marcarTodos, this._cmbUsuarios);
  }
  
  gerarRelatorio() {
    const datas = this._relatorioSuporteService.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const valoresTratados = this._relatorioSuporteService.atribuirStringVaziaSeNulo(this.cmbDepartamento, this.cmbTecnico);
    
    if (datas === null) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha os campos de data");
      return;
    }

    if (!this._relatorioSuporteService.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }
    
    const agendamentoDetalhado = this.ckbMostrarAgendamentoDetalhado ? 'S' : 'N';   
    const usuariosSelecionados = this._relatorioSuporteService.obterDadosSelecionadosFormatados(this._cmbUsuarios);
    
    const link: String = `/relatorio/RelatorioIndicadoresAtendimento.php?departamento=${valoresTratados[0]}&dataDe=${datas.dataDeFormatada}&dataAte=${datas.dataAteFormatada}&visualizarAgendamentoDetalhado=${agendamentoDetalhado}&idAgendamentoSuporte=${-1}&idAgendamentoPlantao=${-1}&idAgendamentoAtendimento=${-1}usuarioSelecionado=${usuariosSelecionados}`;
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
    
    //Verificar referente a idAgendamento...
    // http://sgps.sgsistemas.com.br/SGPSWeb/relatorio/RelatorioAgendamentoRealizado.php?departamento=1&dataDe=18/01/2024&dataAte=19/01/2024&visualizarAgendamentoDetalhado=N&idAgendamentoSuporte=-1&idAgendamentoPlantao=-1&idAgendamentoAtendimento=%20-1,%2  0-1,%20-1%20&usuarioSelecionado=646,142    
  }
}
