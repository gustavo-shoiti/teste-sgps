import { Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})

export class CardComponent implements OnInit{
  @ViewChild('cardDraggable', { static: true }) cardDraggable!: ElementRef;
  @ViewChild('cardHeaderElement', { static: true }) cardHeaderElement!: ElementRef;
  @ViewChild('cardFooterElement', { static: true }) cardFooterElement!: ElementRef;

  @Input() footer = true;
  @Input() dialogClass = "";

  public visible = false;

  dragging = false;
  initialX = 0;
  initialY = 0;

  private static zIndexCounter = 1;
  zIndex: number;

  constructor(){
    this.zIndex = CardComponent.zIndexCounter ++;
  }

  ngOnInit(): void {
    this.zIndex = CardComponent.zIndexCounter ++;
    this.setElementDraggable();
  }

  setElementDraggable() {
    const draggableElement = this.cardDraggable.nativeElement;
    const cardHeaderElement = this.cardHeaderElement.nativeElement;
    const cardFooterElement = this.cardFooterElement.nativeElement;
    
    cardHeaderElement.addEventListener('mousedown', (event: any) => {
      if(event.target.localName == "div"){
        this.dragging = true;
        this.initialX = event.clientX - draggableElement.offsetLeft;
        this.initialY = event.clientY - draggableElement.offsetTop;
        this.zIndex = CardComponent.zIndexCounter ++
      }
    });

    cardFooterElement.addEventListener('mousedown', (event: any) => {
      this.dragging = true;
      this.initialX = event.clientX - draggableElement.offsetLeft;
      this.initialY = event.clientY - draggableElement.offsetTop;
      this.zIndex = CardComponent.zIndexCounter ++
      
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


  doubleClick(event: any){
    if(event.target.localName == "div")
      switch (this.dialogClass) {
        case 'w-100':
          this.dialogClass = 'w-75'
          break;
        case 'w-75':
          this.dialogClass = 'w-50'
          break;
        default:
          this.dialogClass = 'w-100'
          break;
      }
    }
}
