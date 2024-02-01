import { Option } from 'src/app/model/shared/option';

export class OptionWithCheck extends Option {
    check: boolean;

    constructor(label: string, value: string, check: boolean) {
        super(label, value);
        this.check = check;
    }

    public obterSelecionado(): OptionWithCheck | undefined {
        if (this.check === true) {
            return this;
        }
    }

    public alternarStatusCheckPorId(id: string): void {
        if (this.value === id) {
            this.check = !this.check;
        }
    }

    public alterarStatusCheckParaTodos(status: boolean, array: OptionWithCheck[]): void {
        array.forEach(item =>{
          item.check = status;
        });
    }
}