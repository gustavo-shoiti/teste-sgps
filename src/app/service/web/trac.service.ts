import { ServiceConst } from './../../const/service-const';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TracService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(TracService.name, ServiceConst.TRAC);
   }

   listarVersionTrac(): Promise<ResponseAmf>{
    return super.invoke('listarVersionTrac',[])
   }

  listarVersoes(filtros: any[]): Promise<ResponseAmf> {
    return super.invoke('listarVersao', [filtros, 10]);
  }

   listarTicketType(): Promise<ResponseAmf>{
    return super.invoke('listarTicketType',[])
   }

   listarPriority(ordenacaoTelaOrdemServico = false): Promise<ResponseAmf>{
    return super.invoke('listarPriority',[ordenacaoTelaOrdemServico])
   }

   listarReworkType(): Promise<ResponseAmf>{
    return super.invoke('listarReworkType',[])
   }

   listarMilestone(milestone: Array<any> ): Promise<ResponseAmf>{
    return super.invoke('listarMilestone',[milestone])
   }

}
