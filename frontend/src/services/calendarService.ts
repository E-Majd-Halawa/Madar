import type { CalendarService } from '@/api/contracts';
import { mockCalendarService } from '@/api/mock/mockCalendarService';
import { httpCalendarService } from '@/api/adapters/http/httpCalendarService';
import { useMocks } from '@/services/serviceMode';

export const calendarService: CalendarService = useMocks() ? mockCalendarService : httpCalendarService;
