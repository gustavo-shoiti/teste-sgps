export class UsuariosSvn {

  _explicitType: string = 'web.UsuariosSvn';

  user: String;
  pass: String;

  constructor(user?: String,
              pass?: String,
              ) {
    this.user = user || '';
    this.pass = pass || '';
  }

}
