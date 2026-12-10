import { PeriodPipe } from './period.pipe';

describe('PeriodPipe', () => {
  const pipe = new PeriodPipe();

  it('formats a single month', () => {
    expect(pipe.transform({ start: '2024-05' })).toBe('May 2024');
  });

  it('formats a range of months', () => {
    expect(pipe.transform({ start: '2022-11', end: '2022-12' })).toBe('Nov 2022 – Dec 2022');
  });

  it('formats an ongoing period', () => {
    expect(pipe.transform({ start: '2023-09', end: 'present' })).toBe('Sep 2023 – Present');
  });

  it('formats a range of years', () => {
    expect(pipe.transform({ start: '2019', end: '2023' })).toBe('2019 – 2023');
  });

  it('formats a bare date', () => {
    expect(pipe.transform('2021-06')).toBe('Jun 2021');
  });
});
