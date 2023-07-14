import { AtividadeGeral } from './atividade-geral';

export class AgendamentoRapido {

  _explicitType: string = 'web.AgendamentoRapido';
  
  id: number;
  fkIdUsuario: number;
  fkIdWebAtividadeGeral: number;
  cor: string;
  letra: string;
  fkIdDepartamento: number;
  atividadeGeral: AtividadeGeral;

  constructor(id?: number,
    fkIdUsuario?: number,
    fkIdWebAtividadeGeral?: number,
    cor?: string,
    letra?: string,
    fkIdDepartamento?: number,
    atividadeGeral?: AtividadeGeral
  ) {
    this.id = id || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdWebAtividadeGeral = fkIdWebAtividadeGeral || 0;
    this.cor = cor || '';
    this.letra = letra || '';
    this.fkIdDepartamento = fkIdDepartamento || 0;
    this.atividadeGeral = atividadeGeral || new AtividadeGeral;
  }

}
