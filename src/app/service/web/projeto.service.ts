import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Projeto } from 'src/app/model/web/projeto';

@Injectable({
  providedIn: 'root'
})

export class ProjetoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(ProjetoService.name, ServiceConst.PROJETO, new TokenCookieService(_cookieService));
   }

   listar(filtro: Filtro[], qtde: number = 100): Promise<ResponseAmf> {
     return super.invoke('listar', [filtro, qtde]);
   }

  listlistarMilestonear (filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('listarMilestone', [filtro]);
  }

  localizarMilestone (filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('localizarMilestone', [filtro]);
  }

  listarAbertos(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listarAbertos', [filtro]);
  }

  salvar(projeto: Projeto): Promise<ResponseAmf>{
    return super.invoke('salvar', [projeto]);
  }
  localizar(id: number): Promise<ResponseAmf>{
    return super.invoke('localizar', [id]);
  }

  salvarProjetoAnaliseRisco(analiseRisco: Array<any>): Promise<ResponseAmf>{
    return super.invoke('salvarProjetoAnaliseRisco', [analiseRisco]);
  }

  gerarPlanoProjeto(geral: Array<any>): Promise<ResponseAmf>{
    return super.invoke('gerarPlanoProjeto', [geral]);
  }

  gerarPlanoProjetoQualidade(id: string): Promise<ResponseAmf>{
    return super.invoke('gerarPlanoDeProjetoQualidade', [id]);
  }

  salvarProjetoTreinamento(geral: Array<any>): Promise<ResponseAmf>{
    return super.invoke('salvarProjetoTreinamento', [geral]);
  }

  listarVersaoSistema(): Promise<ResponseAmf> {
    return super.invoke('listarVersaoSistema', []);
  }

  listarIndicadoresRestrospectiva(milestone: string, sprint: string, id: number): Promise<ResponseAmf> {
    return super.invoke('listarIndicadoresRestrospectiva', [milestone, sprint,id]);
  }

  excluir(id: number): Promise<ResponseAmf> {
    return super.invoke('excluir', [id]);
  }

  listarReuniaoMensalMilestone(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listarReuniaoMensalMilestone', [filtro]);
  }

}
