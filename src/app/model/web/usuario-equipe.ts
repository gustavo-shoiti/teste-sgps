import {Equipe} from './equipe';

export class UsuarioEquipe {

  _explicitType: string = 'web.UsuarioEquipe';

  id: number;
  equipe: Equipe;
  fkIdWebUsuario: number;
  consideraIndicadores: boolean;

  constructor(id?: number,
              equipe?: Equipe,
              fkIdWebUsuario?: number,
              consideraIndicadores?: boolean) {
    this.id = id || 0;
    this.equipe = equipe || new Equipe();
    this.fkIdWebUsuario = fkIdWebUsuario || 0;
    this.consideraIndicadores = consideraIndicadores || false;
  }
}
