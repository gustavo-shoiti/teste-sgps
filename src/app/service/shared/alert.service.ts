import {Injectable} from '@angular/core';
import Swal, { SweetAlertType } from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  constructor() {
  }

  question(titulo: string, mensagem: string, callbackConfirm?: any) {
    Swal({
      title: titulo,
      text: mensagem,
      type: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Continuar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.value) {
        callbackConfirm();
      }
    });
  }

  questionYesNo(titulo: string, mensagem: string, callbackConfirmYes?: any,callbackConfirmNo?: any, confirmButtonText?: string, cancelButtonText?: string  ) {
    Swal({
      title: titulo,
      text: mensagem,
      type: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: confirmButtonText ? confirmButtonText : 'Continuar',
      cancelButtonText: cancelButtonText ? cancelButtonText : 'Cancelar'
    }).then((result) => {
      if (result.value) {
        callbackConfirmYes();
      }else{
        callbackConfirmNo();
      }
    });
  }

  questionDinamic(titulo: string, mensagem: string, nomeBotaoYes: string, nomeBotaoNo: string, callbackConfirmYes?: any,callbackConfirmNo?: any  ) {
    Swal({
      title: titulo,
      text: mensagem,
      type: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: nomeBotaoYes,
      cancelButtonText: nomeBotaoNo
    }).then((result) => {
      if (result.value) {
        callbackConfirmYes();
      }else if(result.dismiss === Swal.DismissReason.cancel){
        callbackConfirmNo();
      }
    });
  }

  substituirApontamento(titulo: string, mensagem: string, callbackConfirmYes?: any,callbackConfirmNo?: any) {
    Swal({
      title: titulo,
      text: mensagem,
      type: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Substituir',
      cancelButtonText: 'Preencher..',
    }).then((result) => {
      if (result.value) {
        callbackConfirmYes();
      }else{
        callbackConfirmNo();
      }
    });
  }


  message(titulo: string, mensagem: string) {
    Swal({
      title: titulo,
      text: mensagem,
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'Voltar',
    }).catch(Swal.noop);
  }

  messageV2(titulo: string, mensagem: string, tipo: SweetAlertType, textoBotao: string) {
    Swal({
      title: titulo,
      text: mensagem,
      type: tipo,
      confirmButtonColor: '#3085d6',
      confirmButtonText: textoBotao,
    }).catch(Swal.noop);
  }

  inputEmail(titulo: string) {
    return Swal({
      title: titulo,
      input: 'email',
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'Confirmar',
    });
  }

  withLink(titulo: string, mensagem: string, descricaoLink: string, link: string) {
    return Swal({
      title: titulo,
      html: `${mensagem} </br> <a style="color: #2196f3; font-weight: 600; text-decoration: none; cursor: pointer; font-size: 1.125em" href="${link}">${descricaoLink}</a>`,
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'Fechar',
    });
  }
}
