import { AtaSp1Sp2Component } from './ata-sp1-sp2/ata-sp1-sp2.component';
import { AtaAlteracoesTicketComponent } from './ata-alteracoes-ticket/ata-alteracoes-ticket.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AtaEncerramentoReuniaoComponent } from './ata-encerramento-reuniao/ata-encerramento-reuniao.component';
import { AtaRetrospectivaComponent } from './ata-retrospectiva/ata-retrospectiva.component';
import { AtaReviewComponent } from './ata-review/ata-review.component';
import { AtaReuniaoSemanalQualidadeComponent } from './ata-reuniao-semanal-qualidade/ata-reuniao-semanal-qualidade.component';
import { ListaParcipantesAtasComponent } from './lista-parcipantes-atas/lista-parcipantes-atas.component';

const routes: Routes = [
  // {
  //     path: 'ata-encerramento-reuniao',
  //     component: AtaEncerramentoReuniaoComponent,
  // },
  {
    path: 'ata-alteracao-ticket',
    component: AtaAlteracoesTicketComponent,
  },
  {
    path: 'ata-retrospectiva',
    component: AtaRetrospectivaComponent,
  },
  // {
  //   path: 'ata-reuniao-mensal',
  //   component: AtaReuniaoSemanalQualidadeComponent,
  // },
  {
    path: 'ata-review',
    component: AtaReviewComponent,
  },
  {
    path: 'ata-sp1-sp2',
    component: AtaSp1Sp2Component,
  },
  {
    path: 'lista-participantes-ata',
    component: ListaParcipantesAtasComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AtaReunioesRoutingModule { }
