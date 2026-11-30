import type { TaskService } from '@/api/contracts';
import { mockTaskService } from '@/api/mock/mockTaskService';
import { httpTaskService } from '@/api/adapters/http/httpTaskService';
import { useMocks } from '@/services/serviceMode';

export const taskService: TaskService = useMocks() ? mockTaskService : httpTaskService;
