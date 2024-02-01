export class TipoVisita {

    _explicitType: string = 'sgps.TipoVisita';

    idTipo: number;
    nomeTipo: string;
    tipo: string;

    constructor(idTipo?: number, nomeTipo?: string, tipo?: string) {
        this.idTipo = idTipo || 0;
        this.nomeTipo = nomeTipo || '';
        this.tipo = tipo || '';
    }
}