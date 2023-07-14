
export class Revision {

  _explicitType: string = 'trac.Revison';

    repos: number;
	rev: String;
	time: String;
	author: String;
	message: String;
	ticket: String;

    constructor(repos?: number,
				rev?: String,
				time?: String,
				author?: String,
				message?: String,
				ticket?: String){
		this.repos = repos || 0;
		this.rev = rev || '';
		this.time = time || '';
		this.author = author || '';
		this.message = message || '';
		this.ticket = ticket || '';
    }

	getRevSemZerosAEsquerda(){
		var removeZerosAEsquerda:RegExp = /^0+/g;
		return this.rev == null? "":this.rev.replace(removeZerosAEsquerda, "");
	}
}
