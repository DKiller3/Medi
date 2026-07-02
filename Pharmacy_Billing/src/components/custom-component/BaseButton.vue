<template>
  <button :class="['btn', variant]" :disabled="disabled" @click="$emit('click')">
    <slot />
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
  },

  disabled: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['click'])
</script>

<style scoped>
.btn {
  border: none;
  border-radius: 8px;
  padding: 12px 18px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.btn:hover {
  opacity: 0.9;
}

.primary {
  background: #2563eb;
  color: white;
}

.success {
  background: #16a34a;
  color: white;
}

.danger {
  background: #dc2626;
  color: white;
}

.warning {
  background: #f59e0b;
  color: white;
}

.secondary {
  background: #e5e7eb;
  color: #111827;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
