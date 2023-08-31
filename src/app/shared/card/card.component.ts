import { Component, ElementRef, Input, ViewChild} from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})

export class CardComponent {
  @ViewChild('cardDraggable', { static: true }) cardDraggable!: ElementRef;
  @ViewChild('cardHeaderElement', { static: true }) cardHeaderElement!: ElementRef;
  @ViewChild('cardFooterElement', { static: true }) cardFooterElement!: ElementRef;

  @Input() footer = true;
  @Input() dialogClass = "w-75";
  public visible = false;

  dragging = false;
  initialX = 0;
  initialY = 0;

  private static zIndexCounter = 1;
  zIndex: number;

  constructor(){
    this.zIndex = CardComponent.zIndexCounter ++;
  }

  setElementDraggable() {
    const draggableElement = this.cardDraggable.nativeElement;
    const cardHeaderElement = this.cardHeaderElement.nativeElement;
    const cardFooterElement = this.cardFooterElement.nativeElement;

    cardHeaderElement.addEventListener('mousedown', (event: MouseEvent) => {
      this.dragging = true;
      this.initialX = event.clientX - draggableElement.offsetLeft;
      this.initialY = event.clientY - draggableElement.offsetTop;
      this.zIndex = CardComponent.zIndexCounter++
    });

    cardFooterElement.addEventListener('mousedown', (event: MouseEvent) => {
      this.dragging = true;
      this.initialX = event.clientX - draggableElement.offsetLeft;
      this.initialY = event.clientY - draggableElement.offsetTop;
      this.zIndex = CardComponent.zIndexCounter++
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

  public hide(){
    this.visible = false;
  }

  public show(){
    this.zIndex = CardComponent.zIndexCounter ++;
    this.setElementDraggable();

    this.visible = true;
  }

  doubleClick(){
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
