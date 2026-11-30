import type { NotificationService } from '@/api/contracts';
import { mockNotificationService } from '@/api/mock/mockNotificationService';
import { httpNotificationService } from '@/api/adapters/http/httpNotificationService';
import { useMocks } from '@/services/serviceMode';

export const notificationService: NotificationService = useMocks() ? mockNotificationService : httpNotificationService;
