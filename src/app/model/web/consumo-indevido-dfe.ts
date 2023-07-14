export class ConsumoIndevidoDfe {

  _explicitType: string = 'web.ConsumoIndevidoDFE';

  id: number;
  fkIdDFETipoConsulta: string;
  fkIdDFEServidor: string;
  fkIdDFEModelo: string;
  quantidade: string;
  tempo: string;

  tipoConsulta: string;
  servidor: string;
  modelo: string;

  constructor (id?: number,
               fkIdDFETipoConsulta?: string,
               fkIdDFEServidor?: string,
               fkIdDFEModelo?: string,
               quantidade?: string,
               tempo?: string,
               tipoConsulta?: string,
               servidor?: string,
               modelo?: string) {
    this.id = id || 0;
    this.fkIdDFETipoConsulta = fkIdDFETipoConsulta || '';
    this.fkIdDFEServidor = fkIdDFEServidor || '';
    this.fkIdDFEModelo = fkIdDFEModelo || '';
    this.quantidade = quantidade || '';
    this.tempo = tempo || '';
    this.tipoConsulta = tipoConsulta || '';
    this.servidor = servidor || '';
    this.modelo = modelo || '';
  }
}
