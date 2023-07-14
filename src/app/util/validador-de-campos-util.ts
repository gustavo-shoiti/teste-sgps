import { AlertService } from './../service/shared/alert.service';
import { async } from '@angular/core/testing';

// import mx.events.ValidationResultEvent;
// import mx.validators.Validator;

export class ValidadorDeCampoUltil {

          /*
         * Recebe os mx:RegExpValidator a serem verificados.
         * Retorna verdadeiro quando nenhum está inválido, e falso caso contrário.
         */


        constructor(private _alertService: AlertService){

        }

        async validar( validators: any[], exibeMensagem: Boolean = true ) {
          // var events: any[] = ValidatorUtil.validateAll( validators );

          //   events.forEach(let event: ValidationResultEvent => {
          //     if( event.type == ValidationResultEvent.INVALID ) {
          //       if (exibeMensagem) {
          //         await this._alertService.mensagem( "Atenção", event.message, AlertWindow.ALERTA_ERRO );
          //       }
          //       return false;
          //     }
          //     return true;
          // });
        }
}
