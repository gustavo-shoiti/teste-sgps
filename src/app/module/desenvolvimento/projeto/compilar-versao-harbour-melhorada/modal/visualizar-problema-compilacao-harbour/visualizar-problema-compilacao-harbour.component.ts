import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { CompilacaoHarbourService } from 'src/app/service/web/compilacao-harbour.service';
import { CompilacaoHarbour } from 'src/app/model/web/compilacao-harbour';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';


@Component({
  selector: 'app-visualizar-problema-compilacao-harbour',
  templateUrl: './visualizar-problema-compilacao-harbour.component.html',
  styleUrls: ['./visualizar-problema-compilacao-harbour.component.scss']
})
export class VisualizarProblemaCompilacaoHarbourComponent implements OnInit {

  @ViewChild('modalVisualizarProblemasCompilacaoHarbour') modalVisualizarProblemasCompilacaoHarbour!: ModalBasicComponent;

  titulo: string = "";

  formulario: FormGroup;

  constructor(private _compilacaoHarbourService: CompilacaoHarbourService) {
    this.formulario = new FormGroup({
      log: new FormControl('')
    })
   }

  ngOnInit() {
  }

  hide(){
    this.modalVisualizarProblemasCompilacaoHarbour.hide();
  }

  async obterStatus(id: number){
    try {
      let res = await this._compilacaoHarbourService.obterStatusCompilacao(id);
      this.mostraProblema(Object.assign(new CompilacaoHarbour(), res.data.body));

    } catch (error) {
      console.log(error);
    }
  }

  mostraProblema( compilacaoHarbour: CompilacaoHarbour ) {
    console.log(compilacaoHarbour);
    this.titulo = compilacaoHarbour.outputfile + " - " + compilacaoHarbour.timestamp + " - " + compilacaoHarbour.outputtype;
    this.formulario.controls['log'].setValue(compilacaoHarbour.output);
    this.modalVisualizarProblemasCompilacaoHarbour.show();

  }

}
