import {Auditoria} from '../model/web/auditoria';
import {StringUtil} from './string-util';
import {environment} from '../../environments/environment';

export class AuditoriaUtil {

  static gerarRecursoProjeto(auditoria: Auditoria): string {
    let projeto = auditoria.summaryTicket.split('-')[1];
    if (projeto.length) {
      let strArray = projeto.toLowerCase().split(' ');
      console.info(strArray);
      if (strArray.length) {
        let link = '';
        for (let str of strArray) {
          if (str.trim()) {
            link = link.concat(StringUtil.capitalizeFirstLetter(str));
            link = link.concat(' ');
          }
        }
        console.info(link);
        return link;
      }
    }
    return '';
  }

  static gerarLink(auditoria: Auditoria): string {
    return `${environment.urlTrack}/milestone/${AuditoriaUtil.gerarRecursoProjeto(auditoria)}`;
  }

}
