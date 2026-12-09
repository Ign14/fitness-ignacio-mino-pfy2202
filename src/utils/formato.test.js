import {
  formatearDescanso,
  formatearFecha,
  formatearMinutos,
  formatearNumero,
  normalizar,
} from './formato.js'

describe('utilidades de formato', () => {
  test.each([
    [30, '30 min'],
    [60, '1 h'],
    [95, '1 h 35 min'],
  ])('formatearMinutos(%i) → %s', (min, esperado) => {
    expect(formatearMinutos(min)).toBe(esperado)
  })

  test.each([
    [0, '—'],
    [45, '45 s'],
    [90, '90 s'],
    [120, '2 min'],
  ])('formatearDescanso(%i) → %s', (seg, esperado) => {
    expect(formatearDescanso(seg)).toBe(esperado)
  })

  test('formatea números y fechas en español de Chile', () => {
    expect(formatearNumero(1234)).toBe('1.234')
    expect(formatearFecha('2026-12-09T15:30:00Z')).toMatch(/dic/)
  })

  test('normalizar quita tildes, mayúsculas y espacios', () => {
    expect(normalizar('  Glúteos ')).toBe('gluteos')
  })
})
