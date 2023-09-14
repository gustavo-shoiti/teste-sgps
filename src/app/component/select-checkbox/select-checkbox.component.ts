import { Component, ElementRef, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-select-checkbox',
  templateUrl: './select-checkbox.component.html',
  styleUrls: ['./select-checkbox.component.scss']
})
export class SelectCheckboxComponent implements OnInit {

  @Input() _filtroValue = new Array();
  @Input() _filtroSelecionado = 0;

  selecionado = false;
  quantidade = 0;

  constructor(private elementRef: ElementRef) { }

  ngOnInit() {
    this.quantidadeSelecionada();
  }

  quantidadeSelecionada(){
    this.quantidade =  this._filtroValue.filter(f => f.selected).length;
  }

  abrirValores(){
    this.selecionado ? this.selecionado = false: this.selecionado = true;
  }

  selecionarValor(texto: any, selected: any){

    this._filtroValue.forEach(valor => {
      if(valor.texto == texto){
        valor.selected = !selected;
      }
    })

    this.quantidadeSelecionada();
  }

  @HostListener('document:click', ['$event.target'])
  onClick(targetElement: any) {
    const clickedInside = this.elementRef.nativeElement.contains(targetElement);
    if (!clickedInside) {
      this.selecionado = false;
    }
  }
}
