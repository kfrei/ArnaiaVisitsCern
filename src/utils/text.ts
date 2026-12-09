/**
 * Greek all-caps typography rule: capital letters never carry accents (τόνους).
 * Removes the acute/tonos mark while keeping dialytika (e.g. Ϊ, Ϋ), then uppercases.
 */
export function caps(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\u0301/g, '')
    .normalize('NFC')
    .toLocaleUpperCase('el');
}
