export interface BirthdayConfig {
  /** The birthday star's name. */
  name: string
  /** Chapter / age shown on stickers and in the copy. */
  age: number
  /** Month name, e.g. "December". */
  month: string
  /** Day of the month, e.g. "24". */
  day: string
  /** Optional signature for the letter. Empty string falls back to "always". */
  from: string
}

const DEFAULTS: BirthdayConfig = {
  name: 'Yoon Thiri Phyu',
  age: 24,
  month: 'January',
  day: '08',
  from: 'Aung Myint Myat',
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function clean(value: string | null, maxLength: number): string | null {
  if (!value) return null
  const cleaned = value.replace(/\s+/g, ' ').trim().slice(0, maxLength)
  return cleaned.length > 0 ? cleaned : null
}

function titleCase(value: string): string {
  return value
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/**
 * The site works out of the box with the defaults above. You can also
 * personalise it without touching code by adding query parameters:
 *
 *   /?name=Noor&age=30&from=Alex&month=June&day=12
 */
export function getBirthdayConfig(search: string): BirthdayConfig {
  const params = new URLSearchParams(search)

  const rawName = clean(params.get('name'), 22)
  const rawFrom = clean(params.get('from'), 24)
  const rawAge = Number.parseInt(params.get('age') ?? '', 10)
  const rawMonth = clean(params.get('month'), 12)
  const rawDay = Number.parseInt(params.get('day') ?? '', 10)

  const month = rawMonth
    ? (MONTHS.find((m) => m.toLowerCase() === rawMonth.toLowerCase()) ?? DEFAULTS.month)
    : DEFAULTS.month

  return {
    name: rawName ? titleCase(rawName) : DEFAULTS.name,
    age: Number.isFinite(rawAge) && rawAge >= 1 && rawAge <= 120 ? rawAge : DEFAULTS.age,
    month,
    day: Number.isFinite(rawDay) && rawDay >= 1 && rawDay <= 31 ? String(rawDay) : DEFAULTS.day,
    from: rawFrom ?? DEFAULTS.from,
  }
}

export const birthday: BirthdayConfig = getBirthdayConfig(
  typeof window === 'undefined' ? '' : window.location.search,
)

export const dateLabel = `${birthday.month} ${birthday.day}`
export const signature = birthday.from || 'Aung Myint Myat'
export const firstName = birthday.name.split(' ')[0] || birthday.name
