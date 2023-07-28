import { environment } from './../../../../../../environments/environment';
import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

@Component({
  selector: 'app-visualizar-imagem',
  templateUrl: './visualizar-imagem.component.html',
  styleUrls: ['./visualizar-imagem.component.scss']
})
export class VisualizarImagemComponent {

  @ViewChild('modalVisualizarImagem') modalVisualizarImagem!: ModalBasicComponent;

  diretorio: string = "";
  titulo: string = "";

  imagem: boolean = false;

  constructor() { }

  hide() {
    this.modalVisualizarImagem.hide();
  }

  open(row: any, diretorio: string, valorFiltro: string, img: boolean) {
    console.log('opwn')
    if(row.id != 0){
        this.diretorio = environment.urlAnexo + diretorio + valorFiltro + "/" + row.nome + row.tipo;
      this.titulo = row.nome;
      this.modalVisualizarImagem.show();
    }else{
      if(img){
        this.diretorio = 'data:image/'+ row.tipo.slice(-3) +';base64,'+ row.arquivo.arquivo;
        this.titulo = row.nome;
        this.modalVisualizarImagem.show();
      }else{
        let pdfWindow = window.open("")!;
        pdfWindow.document.write(
            "<iframe width='100%' height='100%' src='data:application/" + row.tipo.slice(-3) + ";base64, " + row.arquivo.arquivo + "'></iframe>")
      }
    }
  }

}
