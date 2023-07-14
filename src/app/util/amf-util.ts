export class AmfUtil {

    static validarResponse(response: any): boolean {
        if (!response) {
            console.error('Não retornado nada.');
            return false;
        }
        if (!response.data) {
            console.error('Não retornado nenhum data.');
            return false;
        }
        if (!response.data.body) {
            console.error('Não retornado nenhum body.');
            return false;
        }
        return true;
    }

}
