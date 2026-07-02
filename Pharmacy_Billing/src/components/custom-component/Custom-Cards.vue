<template>
  <div class="stats-card" :style="{ borderLeftColor: color }">
    <div>
      <p class="stats-title">{{ title }}</p>
      <h2 class="stats-value">{{ value }}</h2>

      <div class="stats-bottom">
        <span class="stats-percent" :class="isDown ? 'down' : 'up'">
          {{ isDown ? '↓' : '↑' }} {{ percent }}
        </span>
        <span class="stats-text">vs last month</span>
      </div>
    </div>

    <div class="stats-icon" :style="{ color: color, background: iconBg }">
      <i :class="icon"></i>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  value: String,
  percent: String,
  icon: String,
  color: String,
  iconBg: String,
  isDown: Boolean,
})
</script>

<style scoped>
.stats-card {
  background: #fff;
  border-radius: 14px;
  padding: 24px 28px;
  min-height: 145px;
  border: 1px solid #e5e7eb;
  border-left: 4px solid;
  display: flex;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.stats-title {
  font-size: 13px;
  font-weight: 700;
  color: #536175;
  letter-spacing: 1px;
  margin-bottom: 6px;
}

.stats-value {
  font-size: 34px;
  font-weight: 800;
  color: #06111f;
  margin-bottom: 12px;
}

.stats-bottom {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stats-percent {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 700;
}

.stats-percent.up {
  background: #c9f8dd;
  color: #007a4d;
}

.stats-percent.down {
  background: #ffdede;
  color: #c40000;
}

.stats-text {
  font-size: 13px;
  color: #536175;
}

.stats-icon {
  width: 74px;
  height: 74px;
  border-radius: 0 0 0 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  position: absolute;
  top: 0;
  right: 0;
}
</style>
