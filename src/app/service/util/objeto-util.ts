export class ObjetoUtil{
    static novoObjetoSemReferencia(novo: any, velho: any){
        let new_chaves = Object.keys(novo);
        let chaves = Object.keys(velho);
        new_chaves.forEach((new_chave) => {
            if(new_chave != '_explicitType'){
                chaves.forEach((chave)=>{
                    if(chave == new_chave){
                        novo[new_chave] =  velho[chave];
                    }
                })
            }
        });
        return novo;
    }

    static dateCompare(a:Date, b:Date):Number
    {
        if (a == null && b == null)
            return 0;

        if (a == null)
          return 1;

        if (b == null)
           return -1;

        let na:Number = a.getTime();
        let nb:Number = b.getTime();
        
        if (na < nb)
            return -1;

        if (na > nb)
            return 1;

        return 0;
    }
}
