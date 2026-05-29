<template>
  <router-link v-if="to" :to="to" :class="buttonClasses">
    <slot />
  </router-link>
  <button v-else type="button" :class="buttonClasses">
    <slot />
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'danger'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  },
  to: {
    type: String,
    default: null
  }
})

const buttonClasses = computed(() => {
  const variants = {
    primary: 'app-button--primary',
    secondary: 'app-button--secondary',
    danger: 'app-button--danger'
  }

  const sizes = {
    sm: 'app-button--sm',
    md: 'app-button--md',
    lg: 'app-button--lg'
  }

  return ['app-button', variants[props.variant], sizes[props.size]]
})
</script>
