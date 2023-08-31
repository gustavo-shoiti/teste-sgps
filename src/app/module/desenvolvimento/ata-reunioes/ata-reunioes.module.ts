import { OrdemServicoModule } from 'src/app/module/ordem-servico/ordem-servico.module';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { SelectModule } from 'ng-select';
import { AtaReunioesRoutingModule } from './ata-reunioes-routing.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AtaEncerramentoReuniaoComponent } from './ata-encerramento-reuniao/ata-encerramento-reuniao.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AtaAlteracoesTicketComponent } from './ata-alteracoes-ticket/ata-alteracoes-ticket.component';
import { AtaRetrospectivaComponent } from './ata-retrospectiva/ata-retrospectiva.component';
import { AtaReviewComponent } from './ata-review/ata-review.component';
import { AtaSp1Sp2Component } from './ata-sp1-sp2/ata-sp1-sp2.component';
import { AtaReuniaoSemanalQualidadeComponent } from './ata-reuniao-semanal-qualidade/ata-reuniao-semanal-qualidade.component';
import { ListaParcipantesAtasComponent } from './lista-parcipantes-atas/lista-parcipantes-atas.component';

@NgModule({
  declarations: [AtaEncerramentoReuniaoComponent, AtaAlteracoesTicketComponent, AtaRetrospectivaComponent, AtaReviewComponent, AtaSp1Sp2Component, AtaReuniaoSemanalQualidadeComponent, ListaParcipantesAtasComponent],
  imports: [
    CommonModule,
    AtaReunioesRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    SelectModule,
    NgxDatatableModule,
    OrdemServicoModule 
  ]
})
export class AtaReunioesModule { }
