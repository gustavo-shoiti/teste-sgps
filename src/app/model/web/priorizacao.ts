export class Priorizacao{

    _explicitType: string = "web.Priorizacao";

    id: Number;
	fkIdCategoria: Number;
	tipo: String;
	descricao: String;
	descricaoCategoria: String;
	prazo: Number;
	idCategoria: Number;
	idAlta: Number;
	descricaoAlta: String;
	prazoAlta: Number;
	idNormal: Number;
	descricaoNormal: String;
	prazoNormal: Number;
	idBaixa: Number;
	descricaoBaixa: String;
	prazoBaixa: Number;

    constructor(id?:Number,
				fkIdCategoria?: Number,
				tipo?: String,
				descricao?: String,
				descricaoCategoria?: String,
				prazo?: Number,
				idCategoria?: Number,
				idAlta?: Number,
				descricaoAlta?: String,
				prazoAlta?: Number,
				idNormal?: Number,
				descricaoNormal?: String,
				prazoNormal?: Number,
				idBaixa?: Number,
				descricaoBaixa?: String,
				prazoBaixa?: Number){
		this.id = id || 0;
		this.fkIdCategoria = fkIdCategoria || 0;
		this.tipo = tipo || '';
		this.descricao = descricao || '';
		this.descricaoCategoria = descricaoCategoria || '';
		this.prazo = prazo || 0;
		this.idCategoria = idCategoria || 0;
		this.idAlta = idAlta || 0;
		this.descricaoAlta = descricaoAlta || '';
		this.prazoAlta = prazoAlta || 0;
		this.idNormal = idNormal || 0;
		this.descricaoNormal = descricaoNormal || '';
		this.prazoNormal = prazoNormal || 0;
		this.idBaixa = idBaixa || 0;
		this.descricaoBaixa = descricaoBaixa || '';
		this.prazoBaixa = prazoBaixa || 0;
    }

    priorizacao() {
        this.id = 0;
    }
}

