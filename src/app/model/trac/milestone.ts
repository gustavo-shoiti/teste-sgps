import { Equipe } from './../web/equipe';
import { Projeto } from './../web/projeto';

export class Milestone {

  _explicitType: string = 'trac.Milestone';

  name: String;
  due: String;
  completed: String;
  description: String;
  projetoAtivo: Projeto;
  projeto: Projeto;
  equipe: Equipe;

  constructor(name?: String,
              due?: String,
              completed?: String,
              description?: String,
              projetoAtivo?: Projeto,
              projeto?: Projeto,
              equipe?: Equipe){
    this.name = name || '';
    this.due = due || '';
    this.completed = completed || '';
    this.description = description || '';
    this.projetoAtivo = projetoAtivo || new Projeto();
    this.projeto = projeto || new Projeto();
    this.equipe = equipe || new Equipe();
  }

}
