export class Priority{

    _explicitType:string = 'trac.Priority';

    type:String;
    name:String;
    value:String;

    constructor(
                type?:String,
                name?:String,
                value?:String){
        this.type = type || '';
        this.name = name || '';
        this.value = value || '';
    }
}