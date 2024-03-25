import { NotificationConst } from "../const/notification-const";
import { NotificationService } from "../service/shared/notification.service";

export function handleError(error: any, notifcationService: NotificationService): void {
    console.error(error, Object.keys(error));
    if (error instanceof Error) {
      notifcationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    } else {
      notifcationService.error(NotificationConst.TITLE_DEFAULT, 'Erro desconhecido.');
    }
}