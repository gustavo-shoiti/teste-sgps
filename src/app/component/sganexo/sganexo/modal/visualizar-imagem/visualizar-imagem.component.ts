import { environment } from './../../../../../../environments/environment';
import { Component, HostListener, Input, ViewChild } from '@angular/core';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';

@Component({
  selector: 'app-visualizar-imagem',
  templateUrl: './visualizar-imagem.component.html',
  styleUrls: ['./visualizar-imagem.component.scss']
})
export class VisualizarImagemComponent {

  @ViewChild('modalVisualizarImagem') modalVisualizarImagem!: ModalBasicComponent;

  directorys: string[] = [];
  title: string = "";
  indexImage: number = 0

  @Input() images: string[] = [];
  @Input() currentImageIndex = 0;
  @Input() showViewer = false;

  constructor(
    private _cardManagerService: CardmanagerService) {}

  onClose() {
    this.showViewer = false;
    this._cardManagerService.removeCard("modalVisualizarImagem")
  }

  show() {
    this.showViewer = true
  }

  open(row: any, diretorio: string, valorFiltro: string, img: boolean, anexos: any[]) {
    this.directorys = []
    this.indexImage = 0
    this._cardManagerService.addCard("modalVisualizarImagem")
    if (img) {
      anexos.forEach(anexo => {
        switch (anexo.tipo.toLowerCase()) {
          case '.jpg':
          case '.jpeg':
          case '.png':
          case '.gif':
            this.directorys.push(environment.urlAnexo + diretorio + valorFiltro + "/" + anexo.nome + anexo.tipo)
        }
      });
      this.indexImage = this.directorys.indexOf(environment.urlAnexo + diretorio + valorFiltro + "/" + row.nome + row.tipo)
      this.title = row.nome
      this.showViewer = true
      return
    }
    let pdfWindow = window.open("")!
    pdfWindow.document.write("<iframe width='100%' height='100%' src='data:application/" + row.tipo.slice(-3) + ";base64, " + row.arquivo.arquivo + "'></iframe>")

  }

  next() {
    if (this.directorys.length > this.indexImage + 1)
      this.indexImage++
  }

  previous() {
    if (this.indexImage > 0)
      this.indexImage--
  }

  @HostListener('window:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent) {
    if (this.showViewer) {
      if (event.key === 'ArrowLeft') {
        this.previous();
      } else if (event.key === 'ArrowRight') {
        this.next();
      } else if (event.key === 'Escape') {
        this.onClose()
      }
    }
  }

}
