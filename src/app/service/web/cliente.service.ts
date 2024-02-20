import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Cliente } from 'src/app/model/sgps/cliente';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';


@Injectable({
  providedIn: 'root'
})
export class ClienteService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(ClienteService.name, ServiceConst.CLIENTE, new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[], quantidade:number = 100 ) : Promise<ResponseAmf> {    
    return super.invoke('listar', [filtro, quantidade]);
  }

  listarSgscli(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listarSgscli', [filtro]);
  }

  listarSgscliNumber(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listarSgscli', [filtro]);
  }

  localizar(idCliente: number) {
    return super.invoke('localizar', [idCliente]);
  }

  possuiPesquisaRecenteSatisfacaoCliente(idCliente: number){
    return super.invoke('possuiPesquisaRecenteSatisfacaoCliente', [idCliente]);
  }

  listarClientesSemPesquisa(filtroWhere: Filtro[],filtroHaving: Filtro[], qtde?: number){
    return super.invoke('listarClientesSemPesquisa', [filtroWhere, filtroHaving, qtde]);
  }

  listarCadcliPorEmpresa(empresa: number) {
    return super.invoke('listarCadcliPorEmpresa', [empresa]);
  }

  salvar(cliente: Cliente) {
    return super.invoke('salvar', [cliente]);
  }

  localizarCadcli(cpfCnpj: String) {
    return super.invoke('localizarCadcli', [cpfCnpj]);
  }

  localizarSgscli(cpfCnpj: String) {
    return super.invoke('localizarSgscli', [cpfCnpj]);
  }

  listarClienteAgregado(codcli: number, cnpj: string): Promise<ResponseAmf> {
    return super.invoke('listarClienteAgregado', [codcli, cnpj]);
  }

  listarCadcli(filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('listarCadcli', [filtro]);
  }

}
