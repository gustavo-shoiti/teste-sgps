import {Injectable} from '@angular/core';
import { ToastrService } from 'ngx-toastr';


@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor(private toastr: ToastrService) {}

  showSuccess() {
    this.toastr.success('Hello world!', 'Toastr fun!');
  }

  // private _toastOptions: ToastOptions;

  // constructor(private _toastyService: ToastyService) {
  //   this.initToastyConfig();
  // }

  error(titulo: string, mensagem: string, timeout?: number) {
    this.toastr.error(mensagem, titulo, {
      timeOut: timeout || 5000
    })
  }

  success(titulo: string, mensagem: string, timeout?: number) {
    this.toastr.success(mensagem, titulo, {
      timeOut: timeout || 5000
    })
  }

  warning(titulo: string, mensagem: string, timeout?: number) {
    this.toastr.warning(mensagem, titulo, {
      timeOut: timeout || 5000
    })
  }
}
