import { Filtro } from 'src/app/model/filtro/filtro';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from './../amf.abstract.service';
import { Injectable } from '@angular/core';
import { Categoria } from 'src/app/model/sgps/categoria';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(CategoriaService.name,ServiceConst.CATEGORIA, new TokenCookieService(_cookieService));
   }

   excluir(categoria: Categoria){
    return super.invoke('excluir',[categoria])
  }

  salvar(categoria: Categoria){
    return super.invoke('salvar',[categoria])
  }

   listar(filtros:Filtro[]){
     return super.invoke('listar',[filtros])
   }
}
