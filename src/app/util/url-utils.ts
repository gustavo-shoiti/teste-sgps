import { Parametro } from './../model/web/parametro';
import { environment } from "src/environments/environment";

/**
 * 
 * @param caminhoRelativoRelatorio A url do caminho relativo do arquivo que vai gerar o relatório
 * @param parametros chave e valor dos parâmetros que serão passados 
 * @returns url formatada
 */
export function gerarUrlRelatorio(caminhoRelativoRelatorio: string, ...parametros: [string, string][]): string {
    const urlServidor = environment.urlHost;

    // const url = new URL(caminhoRelativoRelatorio, urlServidor);
    const url = urlServidor + caminhoRelativoRelatorio;
    const parametro = addParametros(...parametros);
    return url + parametro;
  }

  function addParametros(...parametros: [string, string][]) {
    let str = '?';
    for (let i = 0; i < parametros.length; i++) {
      const [chave, valor] = parametros[i];
      str += chave + '=' + valor;
      
      if (i < parametros.length - 1) {
        // Adicionar "&" apenas se não for o último parâmetro
        str += '&';
      }
    }
    return str;
}