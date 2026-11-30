import type { ActivityService } from '@/api/contracts';
import { mockActivityService } from '@/api/mock/mockActivityService';
import { httpActivityService } from '@/api/adapters/http/httpActivityService';
import { useMocks } from '@/services/serviceMode';

export const activityService: ActivityService = useMocks() ? mockActivityService : httpActivityService;
