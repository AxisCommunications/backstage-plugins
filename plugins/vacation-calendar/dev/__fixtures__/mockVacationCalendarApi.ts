import dayjs from 'dayjs';
import schedule from './schedule.json';
import availability from './availability.json';
import { ScheduleInformation, MicrosoftCalendar } from '../../src/api/types';
import { VacationCalendarApi } from '../../src/api';

export const mockVacationCalendarApi: VacationCalendarApi = {
  async getCalendars() {
    return Promise.resolve(schedule as MicrosoftCalendar[]);
  },
  async getAvailability({ users, startDateTime, endDateTime }) {
    const today = dayjs().startOf('day');
    const rangeStart = dayjs(startDateTime);
    const rangeEnd = dayjs(endDateTime);
    const requestedUsers = new Set(users.map(email => email.toLowerCase()));

    return availability.flatMap((entry, userIndex) => {
      if (!requestedUsers.has(entry.scheduleId.toLowerCase())) {
        return [];
      }

      const scheduleItems = entry.scheduleItems.flatMap((item, itemIndex) => {
        const originalStart = dayjs(item.start.dateTime);
        const originalEnd = dayjs(item.end.dateTime);
        // Stagger the events within the default view, keeping their durations.
        const eventDay = today.add(2 + userIndex * 3 + itemIndex * 10, 'day');
        const offset = eventDay.diff(originalStart.startOf('day'), 'day');
        const start = originalStart.add(offset, 'day');
        const end = originalEnd.add(offset, 'day');

        if (!start.isBefore(rangeEnd) || !end.isAfter(rangeStart)) {
          return [];
        }

        const format = 'YYYY-MM-DDTHH:mm:ss.SSS';
        return [
          {
            ...item,
            start: { ...item.start, dateTime: start.format(format) },
            end: { ...item.end, dateTime: end.format(format) },
          },
        ];
      });

      return [{ ...entry, scheduleItems } as ScheduleInformation];
    });
  },
};
