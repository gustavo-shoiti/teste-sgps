import { Option } from "../model/shared/option";

export class StringUtil {

    static capitalizeFirstLetter(str: string): string {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    static trim(str: String) {
        if (str == null) return '';

        var startIndex: number = 0;
        while (this.isWhitespace(str.charAt(startIndex)))
            ++startIndex;

        var endIndex: number = str.length - 1;
        while (this.isWhitespace(str.charAt(endIndex)))
            --endIndex;

        if (endIndex >= startIndex)
            return str.slice(startIndex, endIndex + 1);
        else
            return "";
    }

    static isWhitespace(character: String) {
        switch (character) {
            case " ":
            case "\t":
            case "\r":
            case "\n":
            case "\f":
                return true;

            default:
                return false;
        }
    }

    public static atribuirStringVaziaSeNulo(...valores: string[]): string[] {
        return valores.map(valor => (valor === null ? '' : valor));
    }

    public static setCheckBox(checkbox: boolean) {
        const resultado = checkbox ? "S" : "N";
        return resultado;
    }

    static filterNgSelect(term: string, item: Option){
        const termLowerCase = term.toLowerCase();
        const [codigo, ...nome] = item.label.toLowerCase().split(' - ');
    
        if(/^\d+$/.test(term)){
          return codigo === termLowerCase
        }
    
        return item.label.toLowerCase().includes(term.toLowerCase());
    }

}
