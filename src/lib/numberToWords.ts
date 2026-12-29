const ONES = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
]

const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

/**
 * Spell a whole number (0–99) for use in prose, e.g. 24 → "twenty-four".
 * Falls back to digits for anything outside that range.
 */
export function numberToWords(value: number, capitalize = false): string {
  if (!Number.isFinite(value)) return String(value)
  const n = Math.abs(Math.trunc(value))
  let words: string

  if (n > 99) {
    words = String(value)
  } else if (n < 20) {
    words = ONES[n]
  } else {
    const tens = TENS[Math.floor(n / 10)]
    const ones = n % 10
    words = ones ? `${tens}-${ONES[ones]}` : tens
  }

  if (!capitalize) return words
  return words.charAt(0).toUpperCase() + words.slice(1)
}
