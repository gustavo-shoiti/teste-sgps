import { Component, ElementRef, Input, ViewChild} from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})

export class CardComponent {
  @ViewChild('cardDraggable', { static: true }) cardDraggable!: ElementRef;

  @Input() footer = true;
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
  }

  setElementDraggable(): void {
    const draggableElement = this.cardDraggable.nativeElement;
    draggableElement.addEventListener('mousedown', (event: MouseEvent) => {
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
}
