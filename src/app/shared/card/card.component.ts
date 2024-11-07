import { Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import { AlturaAtalho } from 'src/app/service/util/altura-atalho';
import { AlturaAtalhoSuporte } from 'src/app/service/util/altura-atalho-suporte';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})

export class CardComponent implements OnInit{
  @ViewChild('cardDraggable', { static: true }) cardDraggable!: ElementRef;
  @ViewChild('cardHeaderElement', { static: true }) cardHeaderElement!: ElementRef;
  @ViewChild('cardBody', { static: true }) cardBody!: ElementRef;

  @Input() footer = true;
  @Input() dialogClass = "";

  public visible = false;

  dragging = false;
  initialX = 0;
  initialY = 0;

  private static zIndexCounter = 1;
  zIndex: number;

  alturaAtalho: AlturaAtalho;
  alturaAtalhoSuporte: AlturaAtalhoSuporte;

  constructor(){
    this.alturaAtalho = new AlturaAtalho();
    this.alturaAtalhoSuporte = new AlturaAtalhoSuporte();
    this.zIndex = CardComponent.zIndexCounter ++;
  }

  ngOnInit(): void {
    this.zIndex = CardComponent.zIndexCounter ++;
    this.setElementDraggable();
    this.definirAlturaBody()
  }

  setElementDraggable() {
    const draggableElement = this.cardDraggable.nativeElement;
    const cardHeaderElement = this.cardHeaderElement.nativeElement;
    
    cardHeaderElement.addEventListener('mousedown', (event: any) => {
      if(event.target.localName == "div"){
        this.dragging = true;
        this.initialX = event.clientX - draggableElement.offsetLeft;
        this.initialY = event.clientY - draggableElement.offsetTop;
        this.zIndex = CardComponent.zIndexCounter ++
      }
    });

    document.addEventListener('mousemove', (event: MouseEvent) => {
      if (this.dragging) {
        const newX = event.clientX - this.initialX;
        const newY = event.clientY - this.initialY;
        draggableElement.style.left = newX + 'px';
        draggableElement.style.top = newY + 'px';
      }
    });

    document.addEventListener('mouseup', () => {
      this.dragging = false;
    });
  }

  aFrente(){
    this.zIndex = CardComponent.zIndexCounter ++;
  }

  definirAlturaBody(){
    this.cardBody.nativeElement.style.overflow = `auto`
    this.cardBody.nativeElement.style.overflowX = `hidden`
    this.cardBody.nativeElement.style.setProperty('max-height', `calc(100vh - 145px)`, 'important')
    // if(this.alturaAtalho.alturaAtalho){
      // this.cardBody.nativeElement.style.setProperty('max-height', `calc(100vh - 140px - 65px)`, 'important')
    // }
    if(this.alturaAtalhoSuporte.alturaAtalhoSuporte){
      this.cardBody.nativeElement.style.setProperty('max-height', `calc(100vh - 145px - 35px)`, 'important')
    }
  }

  doubleClick(event: any){
    if(event.target.localName == "div")
      switch (this.dialogClass) {
        case 'w-100':
          this.dialogClass = 'w-75'
          break;
        case 'w-75':
          this.dialogClass = 'w-100'
          break;
      }
    }
}
