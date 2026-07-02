<template>
  <div class="search-box">
    <i class="bi bi-search search-icon"></i>

    <input
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      @input="$emit('update:modelValue', $event.target.value)"
    />

    <i
      v-if="modelValue"
      class="bi bi-x-circle clear-icon"
      @click="$emit('update:modelValue', '')"
    ></i>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: 'Search...',
  },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.search-box {
  width: 100%;
  max-width: 300px;
  height: 45px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  gap: 10px;
}

.search-box input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  background: transparent;
}

.search-icon {
  color: #64748b;
  font-size: 18px;
}

.clear-icon {
  color: #94a3b8;
  font-size: 16px;
  cursor: pointer;
}

.clear-icon:hover {
  color: #ef4444;
}

@media (max-width: 600px) {
  .search-box {
    max-width: 100%;
  }
}
</style>
