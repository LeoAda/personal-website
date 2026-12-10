import { Pipe, PipeTransform } from '@angular/core';
import { PartialDate, Period } from '../data/model';

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function formatPartialDate(date: PartialDate): string {
  const [year, month] = date.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

/** Formats a period as "Sep 2023 – Present", "May 2024" or "2019 – 2023". */
export function formatPeriod({ start, end }: Period): string {
  if (!end || end === start) {
    return formatPartialDate(start);
  }
  const endText = end === 'present' ? 'Present' : formatPartialDate(end);
  return `${formatPartialDate(start)} – ${endText}`;
}

@Pipe({ name: 'period' })
export class PeriodPipe implements PipeTransform {
  transform(value: Period | PartialDate): string {
    return typeof value === 'string' ? formatPartialDate(value) : formatPeriod(value);
  }
}
