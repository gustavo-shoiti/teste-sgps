import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { DateField } from 'src/app/util/date-field-util';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-relatorio-os-aberta-ticket-fechado',
  templateUrl: './relatorio-os-aberta-ticket-fechado.component.html',
  styleUrls: ['./relatorio-os-aberta-ticket-fechado.component.scss']
})
export class RelatorioOsAbertaTicketFechadoComponent implements OnInit {
  @ViewChild('modal') modal!: ModalBasicComponent

  campoDe: string = "";
  campoAte: string = "";

  constructor(private _alertService: AlertService) { }

  ngOnInit() {
  }

  async open() {
    this.modal.show();
  }

  closed() {
    this.modal.hide();
  }

  gerarRelatorio() {
    let dataDe = "";
    let dataAte = "";

    if (this.campoDe != ""){
      dataDe = DateField.dateFormat('dd/MM/yyyy', this.campoDe);
      if(this.campoAte != "") {
        dataAte = DateField.dateFormat('dd/MM/yyyy', this.campoAte);
      }
    }

    if (dataDe != "" && dataAte != "" && dataDe > dataAte) {
      this._alertService.message(NotificationConst.TITLE_ATENCAO, "A data final dever posterior a data inicial");
      return;
    }
    
    let link: String = `/relatorio/RelatorioOSAbertaTicketFechado.php?dataDe=${dataDe.toString()}&dataAte=${dataAte.toString()}`;
    let relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank", "width=800,height=600");
    
  }

}
