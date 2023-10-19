import { AfterViewChecked, AfterViewInit, Component, ElementRef, HostListener, Input, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-select-checkbox',
  templateUrl: './select-checkbox.component.html',
  styleUrls: ['./select-checkbox.component.scss']
})
export class SelectCheckboxComponent implements OnInit, AfterViewChecked {

  @Input() _filtroValue = new Array();
  @Input() _filtroSelecionado = 0;

  @ViewChild('myInput') myInput!: ElementRef;


  selecionado = false;
  quantidade = 0;
  inputWidth: number = 0;

  constructor(private elementRef: ElementRef) { }


  ngAfterViewChecked(): void {
    this.inputWidth = this.myInput.nativeElement.offsetWidth;
  }

  ngOnInit() {
    this.quantidadeSelecionada(); 
    

  }

  quantidadeSelecionada(){
    this.quantidade =  this._filtroValue.filter(f => f.selected).length;
  }

  abrirValores(){
    this.selecionado ? this.selecionado = false: this.selecionado = true;
  }

  async selecionarValor(texto: any, selected: any){

    this._filtroValue.forEach(async valor => {
      if(valor.texto == texto){
        valor.selected = !selected;
        await this.quantidadeSelecionada();
      }
    })

  }

  @HostListener('document:click', ['$event.target'])
  onClick(targetElement: any) {
    const clickedInside = this.elementRef.nativeElement.contains(targetElement);
    if (!clickedInside) {
      this.selecionado = false;
    }
  }
}
