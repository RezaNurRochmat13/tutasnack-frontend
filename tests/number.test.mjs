import assert from 'node:assert/strict'
import test from 'node:test'
import { formatNumber, parseNumber } from '../utils/number.ts'

test('formatNumber pakai separator titik id-ID', () => {
  assert.equal(formatNumber(1000000), '1.000.000')
  assert.equal(formatNumber(1000.5), '1.000,5')
})

test('parseNumber mengubah format titik jadi angka', () => {
  assert.equal(parseNumber('1.000.000'), 1000000)
})

test('parseNumber mengubah koma desimal jadi angka', () => {
  assert.equal(parseNumber('1.000,50'), 1000.5)
})

test('parseNumber mengembalikan 0 untuk input kosong atau invalid', () => {
  assert.equal(parseNumber(''), 0)
  assert.equal(parseNumber('abc'), 0)
})
