import { Component, ElementRef, HostListener } from '@angular/core';

@Component({
  selector: 'app-observacao-agendamento-rapido',
  templateUrl: './observacao-agendamento-rapido.component.html',
  styleUrls: ['./observacao-agendamento-rapido.component.scss']
})
export class ObservacaoAgendamentoRapidoComponent {

  lblTicket = ""
  lblObservacao = ""
  hBoxTicket = false
  hBoxObservacao = false
  hBoxRodapeObservacao = false
  ignoreClick = true
  left = 0
  top = 0
  larguraTotal = window.innerWidth;
  alturaTotal = window.innerHeight;

  constructor(private elementRef: ElementRef){}

  posicionar(left: number, top: number){
    console.log(this.alturaTotal, top);
    
    if(this.alturaTotal < top + 200){
      this.top = this.alturaTotal - 150
    }
    this.left = left
    this.ignoreClick = true;

    setTimeout(() => {
      this.ignoreClick = false;
    }, 0);
    this.hBoxRodapeObservacao = true
    console.log('posicionar', this.hBoxRodapeObservacao);
    
  }

  // @HostListener('document:click', ['$event'])
  // onDocumentClick(event: Event) {
  //   console.log('this.hBoxRodapeObservacao',this.hBoxRodapeObservacao);
    
  //   if (!this.ignoreClick && !this.elementRef.nativeElement.contains(event.target)) {
  //     console.log("entro", this.elementRef.nativeElement.contains(event.target));
  //     this.hBoxRodapeObservacao = false
  //   }
  // }

}
