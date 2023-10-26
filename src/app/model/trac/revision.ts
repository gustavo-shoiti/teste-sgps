
export class Revision {

  _explicitType: string = 'trac.Revison';

    repos: number;
	rev: string;
	time: string;
	author: string;
	message: string;
	ticket: string;

    constructor(repos?: number,
				rev?: string,
				time?: string,
				author?: string,
				message?: string,
				ticket?: string){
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
