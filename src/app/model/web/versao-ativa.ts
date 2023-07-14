export class VersaoAtiva {

  _explicitType: string = 'web.VersaoAtiva';

  id: number;
  fkIdEquipe: number;
  fkIdProjeto: number;
  nameVersionTrac: string;

  constructor(id?: number,
              fkIdEquipe?: number,
              fkIdProjeto?: number,
              nameVersionTrac?: string) {
    this.id = id || 0;
    this.fkIdEquipe = fkIdEquipe || 0;
    this.fkIdProjeto = fkIdProjeto || 0;
    this.nameVersionTrac = nameVersionTrac || '';
  }
}
