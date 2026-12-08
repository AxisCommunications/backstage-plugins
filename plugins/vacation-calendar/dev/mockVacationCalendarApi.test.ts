import { mockVacationCalendarApi } from './__fixtures__/mockVacationCalendarApi';

describe('mock vacation calendar availability', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date(2030, 5, 15, 12));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('shows upcoming vacations in the default window for the requested users', async () => {
    const result = await mockVacationCalendarApi.getAvailability(
      {
        users: ['sophie@mail.com'],
        startDateTime: '2030-06-15T12:00:00',
        endDateTime: '2030-08-14T23:59:59',
      },
      {},
    );

    expect(result.map(entry => entry.scheduleId)).toEqual(['sophie@mail.com']);
    expect(result[0].scheduleItems).toContainEqual(
      expect.objectContaining({
        status: 'oof',
        start: expect.objectContaining({ dateTime: '2030-06-17T13:00:00.000' }),
        end: expect.objectContaining({ dateTime: '2030-06-20T13:15:00.000' }),
      }),
    );
  });

  it('keeps ongoing vacations when the date range starts partway through them', async () => {
    const result = await mockVacationCalendarApi.getAvailability(
      {
        users: ['sophie@mail.com'],
        startDateTime: '2030-06-18T00:00:00',
        endDateTime: '2030-06-19T23:59:59',
      },
      {},
    );

    expect(result[0].scheduleItems).toHaveLength(1);
    expect(result[0].scheduleItems?.[0].start?.dateTime).toBe(
      '2030-06-17T13:00:00.000',
    );
  });
});
