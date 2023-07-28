import { Router } from '@angular/router';
import { Component, OnInit, Input, ViewEncapsulation, ViewChild, HostListener } from '@angular/core';

@Component({
  selector: 'app-modal-basic',
  templateUrl: './modal-basic.component.html',
  styleUrls: ['./modal-basic.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ModalBasicComponent implements OnInit {

  @Input() dialogClass: string = '';
  @Input() hideHeader = false;
  @Input() hideFooter = false;
  public visible = false;
  public visibleAnimate = false;
  public modalId: string = '';
  screenHeight: number = 0;
  screenWidth: number = 0;

  constructor(private router: Router) {}

  ngOnInit() {
  }

  public show() {
    this.visible = true;
    setTimeout(() => this.visibleAnimate = true, 100);
  }

  // optional param for route redirecting
  public hide(route?: string) {
    this.visibleAnimate = false;
    setTimeout(() => {
      this.visible = false;
      if (route != null) {
        this.router.navigateByUrl(route);
      }
    }, 300);
  }

  // modal closes upon pressing escape key
  public keyEscPressed(event: any, route?: string) {
    // this.hide(route);
  }

  //watch screen width and height dinamically
  @HostListener('window:resize', [])
    onResize() {
        this.screenHeight = window.innerHeight;
        this.screenWidth = window.innerWidth;
    }

}
