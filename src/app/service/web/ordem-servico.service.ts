import { Filtro } from './../../model/filtro/filtro';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from './../../const/service-const';
import { OrdemServico } from './../../model/web/ordem-servico';
import { Injectable } from '@angular/core';
import { Cliente } from 'src/app/model/sgps/cliente';
import { OSTestadaObservacao } from 'src/app/model/web/ostestada-observacao';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { ClienteLigacao } from 'src/app/model/web/cliente-ligacao';

@Injectable({
  providedIn: 'root'
})

export class OrdemServicoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(OrdemServicoService.name, ServiceConst.ORDEM_SERVICO,new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[], numeroMaximoOS: number, offset: number = 0, trazerTickethistorico: boolean = true): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro, numeroMaximoOS, offset, trazerTickethistorico]);
  }

  listarAgregado() {
    return super.invoke('listarAgregado', []);
  }

  localizar(codord: number) {
    return super.invoke('localizar', [codord]);
  }

  localizarUltimaSituacaoTecnico(codord: number) {
    return super.invoke('localizarUltimaSituacaoTecnico', [codord]);
  }

  salvar(ordemservico: OrdemServico) {
    return super.invoke('salvar', [ordemservico]);
  }

  salvarLista(ordensServico: OrdemServico[]) {
    return super.invoke('salvarLista', [ordensServico]);
  }

  finalizarOrdensDeServico(ordensServico: OrdemServico[], solucao: string){
    return super.invoke('finalizarOrdensDeServico', [ordensServico, solucao]);
  }

  listarAgregadoAposCarregarOS(codord:number, cliente:Cliente, tipoPlanejadoTeste:String){
    return super.invoke('listarAgregadoAposCarregarOS', [codord, cliente, tipoPlanejadoTeste]);
  }

  listarOSVinculada(codord: number, empresa: number){
    return super.invoke('listarOSVinculada', [codord, empresa]);
  }

  localizarESalvarOSAberta(osPrincipal: String, osDependente: number ){
    return super.invoke('localizarESalvarOSAberta', [osPrincipal, osDependente]);
  }

  excluirVinculo(idVinculo: number){
    return super.invoke('excluirVinculo', [idVinculo]);
  }

  imprimir(istaOSImpressao: any[], caminhoImpressora: String, imprimeDetalhamento: boolean): Promise<ResponseAmf>{
    return super.invoke('imprimir', [istaOSImpressao, caminhoImpressora, imprimeDetalhamento]);
  }

  imprimirResumo(listaOSImpressao: any[], caminhoImpressora: String, imprimeDetalhamento: boolean): Promise<ResponseAmf>{
    return super.invoke('imprimirResumo', [listaOSImpressao, caminhoImpressora, imprimeDetalhamento]);
  }

  imprimirResumoOSPorTecnico(istaOSImpressao: any[], caminhoImpressora: String, imprimeDetalhamento: boolean): Promise<ResponseAmf>{
    return super.invoke('imprimirResumoOSPorTecnico', [istaOSImpressao, caminhoImpressora, imprimeDetalhamento]);
  }

  listarTicketTestado(idOrdemServico: number): Promise<ResponseAmf>{
    return super.invoke('listarTicketTestado', [idOrdemServico])
  }

  localizarObservacaoOSTestada(idOrdemServico: string){
    return super.invoke('localizarObservacaoOSTestada',[idOrdemServico])
  }

  excluirTesteOS(idOrdemServico: String): Promise<ResponseAmf>{
    return super.invoke('excluirTesteOS',[idOrdemServico])
  }

  inserirTeste(listTestada: any[]): Promise<ResponseAmf>{
    return super.invoke('inserirTeste',[listTestada])
  }

  salvarobservacaoOSTestada(osTestadaobservacao: OSTestadaObservacao): Promise<ResponseAmf>{
    return super.invoke('salvarobservacaoOSTestada', [osTestadaobservacao])
  }

  finalizaOSPaisEFilhas(ordemServico: OrdemServico):  Promise<ResponseAmf>{
    return super.invoke('finalizaOSPaisEFilhas', [ordemServico])
  }

  salvarComTelefone(ordemservico: OrdemServico, clienteLigacao: ClienteLigacao):Promise<ResponseAmf>{
    return super.invoke('salvarComTelefone', [ordemservico, clienteLigacao])
  }

}
