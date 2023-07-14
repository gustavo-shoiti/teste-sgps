export class ResponseAmf {

  code: number;
  message: string;
  detail: any;
  data: any;
  headers: any[];

  constructor(code?: number,
              message?: string,
              detail?: any,
              data?: any,
              headers?: any[]) {
    this.code = code || 0;
    this.message = message || '';
    this.detail = detail || 0;
    this.data = data || 0;
    this.headers = headers || [];
  }

}
