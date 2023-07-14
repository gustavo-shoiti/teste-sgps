export class FusoHorarioPorUF {

  _explicitType: string = 'web.FusoHorarioPorUF';
  id: string;
  ano: string;
  uf: string;
  descricaoUf: string;
  gmt: string;
  verao: string;
  dataInicio: string;
  dataFim: string;

  constructor(id?: string,
              ano?: string,
              uf?: string,
              descricaoUf?: string,
              gmt?: string,
              verao?: string,
              dataInicio?: string,
              dataFim?: string) {
    this.id = id || '';
    this.ano = ano || '';
    this.uf = uf || '';
    this.descricaoUf = descricaoUf || '';
    this.gmt = gmt || '';
    this.verao = verao || '';
    this.dataInicio = dataInicio || '';
    this.dataFim = dataFim || '';
  }
}
