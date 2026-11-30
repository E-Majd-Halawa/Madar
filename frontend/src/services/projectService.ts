import type { ProjectService } from '@/api/contracts';
import { mockProjectService } from '@/api/mock/mockProjectService';
import { httpProjectService } from '@/api/adapters/http/httpProjectService';
import { useMocks } from '@/services/serviceMode';

export const projectService: ProjectService = useMocks() ? mockProjectService : httpProjectService;
