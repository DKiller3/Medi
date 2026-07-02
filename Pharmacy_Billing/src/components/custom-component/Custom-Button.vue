<template>
  <button
    :type="type"
    class="custom-button"
    :class="[variant, size]"
    :disabled="disabled || loading"
    @click="$emit('click')"
  >
    <slot>
      {{ loading ? 'Loading...' : label }}
    </slot>
  </button>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: 'Button',
  },
  type: {
    type: String,
    default: 'button',
  },
  variant: {
    type: String,
    default: 'primary',
  },
  size: {
    type: String,
    default: 'md',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['click'])
</script>

<style scoped>
.custom-button {
  border: none;
  border-radius: 5px;
  font-weight: 500;
  cursor: pointer;
  transition: 0.2s;
}

.custom-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.primary {
  background: #0d6efd;
  color: white;
}

.secondary {
  background: #6c757d;
  color: white;
}
.success {
  background: #0f766e;
  color: white;
}

.danger {
  background: #dc3545;
  color: white;
}

.outline {
  background: white;
  color: #0d6efd;
  border: 1px solid #0d6efd;
}

.sm {
  padding: 6px 12px;
  font-size: 14px;
}

.md {
  padding: 10px 18px;
  font-size: 16px;
}

.lg {
  padding: 14px 24px;
  font-size: 18px;
}
</style>
