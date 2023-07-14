import {NotaTecnicaTitulo} from './nota-tecnica-titulo';
import {NotaTecnicaDescricao} from './nota-tecnica-descricao';

export class NotaTecnica {

  _explicitType: string = 'web.NotaTecnica';

  id: number;
  notaTecnicaTitulo: NotaTecnicaTitulo;
  notaTecnicaDescricao: NotaTecnicaDescricao;
  observacao: string;
  ufs: any[];
  uf: string;
  dataInicial: string;

  constructor(id?: number,
              notaTecnicaTitulo?: NotaTecnicaTitulo,
              notaTecnicaDescricao?: NotaTecnicaDescricao,
              observacao?: string,
              ufs?: any[],
              uf?: string,
              dataInicial?: string) {
    this.id = id || 0;
    this.notaTecnicaTitulo = notaTecnicaTitulo || new NotaTecnicaTitulo();
    this.notaTecnicaDescricao = notaTecnicaDescricao || new NotaTecnicaDescricao();
    this.observacao = observacao || '';
    this.ufs = ufs || [];
    this.uf = uf || '';
    this.dataInicial = dataInicial || '';
  }
}
