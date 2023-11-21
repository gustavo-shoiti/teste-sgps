import { Usuario } from './../../model/web/usuario';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(UsuarioService.name, ServiceConst.USUARIO,new TokenCookieService(_cookieService));
  }

  salvar(usuario: Usuario, salvaPermissao = true): Promise<ResponseAmf> {
    return super.invoke('salvar', [usuario, salvaPermissao]);
  }

  listar(filtro: Filtro[], quantidadeListar?: number): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro, quantidadeListar]);
  }

  excluir(id: number): Promise<ResponseAmf> {
    return super.invoke('excluir', [id]);
  }

  localizar(id: number): Promise<ResponseAmf> {
    return super.invoke('localizar', [id]);
  }

  login(usuario: string, senha: string): Promise<ResponseAmf> {
    return super.invoke('efetuarLogin', [usuario, senha]);
  }

  recuperarSenha(email: string): Promise<ResponseAmf> {
    return super.invoke('recuperarSenha', [email]);
  }

  tecnicoTemOSEmAberto(usuario: Usuario): Promise<ResponseAmf> {
    return super.invoke('tecnicoTemOSEmAberto', [usuario]);
  }

  alterarSenha(usuario: Usuario): Promise<ResponseAmf> {
    return super.invoke('alterarSenha', [usuario]);
  }

  atualizarStatusMonitor(atulizaMonitor: String, usuarioId: number): Promise<ResponseAmf>{
    return super.invoke('atualizarStatusMonitor',[atulizaMonitor,usuarioId])
  }

  limpaEstacao(idTecnico: string): Promise<ResponseAmf>{
    return super.invoke('limpaEstacao',[idTecnico])
  }
}
