import { OptionWithCheck } from "../model/shared/OptionWithCheck";
import { Option } from "../model/shared/option";

export function converterOptionsParaOptionsWithCheck(array: Option[], valorInicial: boolean): OptionWithCheck[] {
    const newArray = array.map(item => {
        return new OptionWithCheck(item.label, item.value, valorInicial);
    });
    return newArray;
}