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
  let value = target.value.replace(/[^\d,]/g, '')
  const commaIndex = value.indexOf(',')
  if (commaIndex !== -1) {
    value = value.slice(0, commaIndex + 1) + value.slice(commaIndex + 1).replace(/,/g, '')
  }
  display.value = value
  emit('update:modelValue', parseNumber(value))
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
