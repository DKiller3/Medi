<template>
  <div class="card">
    <div v-if="$slots.title" class="card-header">
      <slot name="title" />
    </div>

    <div class="card-body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}

.card-header {
  margin-bottom: 18px;
  font-size: 16px;
  font-weight: 700;
  color: #111827;
}

.card-body {
  width: 100%;
}
</style>
