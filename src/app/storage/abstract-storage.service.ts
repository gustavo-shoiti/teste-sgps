import { Usuario } from "../model/web/usuario";

export class AbstractStorageService<U> {

  private readonly _KEY;

  constructor(key: string) {
    this._KEY = key;
  }

  public set(u: U) {
    localStorage.setItem(this._KEY, JSON.stringify(u));
  }

  public get(): U {
    return Object.assign(new Usuario ,JSON.parse(localStorage.getItem(this._KEY) || '{}'));
  }

  public delete() {
    localStorage.removeItem(this._KEY);
  }

}


