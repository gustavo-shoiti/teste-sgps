import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";

@Component({
    selector: 'app-departamento-parametro',
    template: `
            <ng-select [items]="optionValues" [(ngModel)]="modelValue" class="form-control-sm col condensed-select" placeholder="Selecionar" (ngModelChange)="get()"
            bindLabel="label" bindValue="value" [appendTo]="'div'">
            </ng-select>
    `,
    styles: []
})
export class DepartamentoParametroComnent {
    @Input() modelValue: any;
    @Input() optionValues = new Array();
    update = new EventEmitter<string>();
    @Output() modelValueOut = new EventEmitter()

    get() {
        this.modelValueOut.emit(this.modelValue);
        return this.modelValue;
    }

    set(value: string) {
        this.modelValue = value;
    }
}