export class RedirectRelatorio {
  public static getProduto(): string {
    let browserUrl = window.location.href.toString();
    let endereco: any[] = browserUrl.split('/');
    let empresa = endereco[endereco.length - 3];
    return empresa;
  }

  public static getEmpresa(): string {
    let produto = this.getProduto().toLowerCase();
    let empresa = '';
    if(produto === 'sgpsweb-angular'){
			empresa = 'http://sgps.sgsistemas.com.br/SGPSWeb';
		}else if(produto === 'rjkweb'){
			empresa = 'http://sgps.sgsistemas.com.br/RJKWeb';
		} else {
      empresa = 'http://sgps.sgsistemas.com.br/SGPSWeb';
    }
    return empresa;
  }
}
