export class ObjetoDesfazerRefazerUtil{

	name: string ='';

	_uid: string = '';

	_timeStamp: Date = new Date();

	parent!: ObjetoDesfazerRefazerUtil;

	children : any;

	ObjetoDesfazerRefazer()
	{
		this._timeStamp = new Date();
	}

	get timeStamp() : Date
	{
		return this._timeStamp;
	}
}
