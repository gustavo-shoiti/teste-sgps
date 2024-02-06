import { Component, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { CidadeHandler } from 'src/app/handler/cidade-handler';
import { EstadoHandler } from 'src/app/handler/estado-handler';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { StringUtil } from 'src/app/util/string-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-clientes-uf-municipios',
  templateUrl: './relatorio-clientes-uf-municipios.component.html',
  styleUrls: ['./relatorio-clientes-uf-municipios.component.scss']
})
export class RelatorioClientesUfMunicipiosComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  cmbCidade: string = '';
  _cmbCidade: Option[] = [];
  cmbEstado: Option = new Option('', '');
  _cmbEstado: Option[] = [];

  //Checks
  checkAtivo: boolean = false;
  checkInativo: boolean = false;
  checkSupenso: boolean = false;
  checkAtivoEspecial: boolean = false;
  checkScpOutros: boolean = false;
  checkControlado: boolean = false;
  checkInadimplente: boolean = false;


  private estadoHandler = new EstadoHandler();
  private cidadeHandler = new CidadeHandler();

  open() {
    this.modal.show();
    this.carregarEstados();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarEstados() {
    this._cmbEstado = await this.estadoHandler.listarEstados('nome', 'sigla');
  }

  private async carregarCidades(uf: string) {
    const filtro = new Array(new Filtro(FiltroConst.CIDADE_UF, uf))
    this._cmbCidade = await this.cidadeHandler.listarCidades(filtro);
  }

  public cmbEstado_changeHandler() {
    this.cmbCidade = '';

    if (!this.cmbEstado) {
      this._cmbCidade = [];
    } else {
      this.carregarCidades(this.cmbEstado.value);
    }
  }

  private adicionarSituacao(...selecionado: {isSelected: boolean, value: string}[]) {
    const resultado: string[] = [];
    selecionado.forEach(({isSelected, value}) => {
      if (isSelected) {
        resultado.push(value);
      }
    });
    return resultado.join(',');
  }

  gerarRelatorio() {

    const [cmbEstado, cmbCidade] = StringUtil.atribuirStringVaziaSeNulo(this.cmbEstado.value, this.cmbCidade);

    const situacao = this.adicionarSituacao(
      { isSelected: this.checkAtivo, value: "1" },
      { isSelected: this.checkInativo, value: "2" },
      { isSelected: this.checkSupenso, value: "3" },
      { isSelected: this.checkAtivoEspecial, value: "4" },
      { isSelected: this.checkScpOutros, value: "5" },
      { isSelected: this.checkControlado, value: "6" },
      { isSelected: this.checkInadimplente, value: "7" }
    );

    const situacaoFinal = situacao || "1,2,3,4,5,6,7";
    
    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioClientePorUFMunicipio.php",
      ['estado', cmbEstado],
      ['cidade', cmbCidade],
      ['situacao', situacaoFinal]
    );
    
    console.log(urlRelatorio);
    window.open(urlRelatorio, "_blank");
  }

}
