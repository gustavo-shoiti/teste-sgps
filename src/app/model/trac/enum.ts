export class Enum {
  _explicitType: string = "trac.Enum";

  type: string;
  name: string;
  value: string;

  constructor(
              type?: string,
              name?: string,
              value?: string) {
    this.type = type || '';
    this.name = name || '';
    this.value = value || '';
  }
}
