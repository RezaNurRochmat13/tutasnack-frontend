<script setup lang="ts">
import { cn } from '~/utils/cn'
import { formatNumber, parseNumber } from '~/utils/number'

interface Props {
  modelValue: number
  id?: string
  placeholder?: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const display = ref(formatNumber(props.modelValue))
const focused = ref(false)

watch(() => props.modelValue, (value) => {
  if (!focused.value) display.value = formatNumber(value)
})

function onFocus() {
  focused.value = true
  display.value = String(props.modelValue).replace('.', ',')
}

function onInput(event: Event) {
  const target = event.target as HTMLInputElement
  const cursor = target.selectionStart ?? target.value.length
  const digitsBeforeCursor = target.value.slice(0, cursor).replace(/\D/g, \"\").length
  let value = target.value.replace(/[^\d,]/g, \"\")
  const commaIndex = value.indexOf(",")
  if (commaIndex !== -1) {
    value = value.slice(0, commaIndex + 1) + value.slice(commaIndex + 1).replace(/,/g, \"\")
  }

  const [integerPart = \"\", decimalPart] = value.split(",")
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, \".\")
  display.value = decimalPart === undefined
    ? formattedInteger
    : `${formattedInteger},${decimalPart}`
  emit("update:modelValue", parseNumber(value))

  nextTick(() => {
    let position = 0
    let seenDigits = 0
    while (position < display.value.length && seenDigits < digitsBeforeCursor) {
      if (/\d/.test(display.value[position])) seenDigits++
      position++
    }
    target.setSelectionRange(position, position)
  })
}

function onBlur() {
  focused.value = false
  const value = parseNumber(display.value)
  emit('update:modelValue', value)
  display.value = formatNumber(value)
}
</script>

<template>
  <input
    :id="id"
    type="text"
    inputmode="decimal"
    :class="cn('flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50')"
    :placeholder="placeholder"
    :value="display"
    @focus="onFocus"
    @input="onInput"
    @blur="onBlur"
  />
</template>
