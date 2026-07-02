<template>
  <header class="header">
    <div class="header-left">
      <h2>Pharmacy Billing</h2>
    </div>
  </header>
</template>

<script setup>
// No script needed
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 85px; /* Sidebar width + gap */
  right: 0;
  height: 55px;
  background: #f1f5f9;
  display: flex;
  align-items: center;
  padding: 0 30px;
}

.header-left {
  display: flex;
  align-items: center;
}

.header-left h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #1e293b;
  font-family: 'Poppins', sans-serif;
}

@media (max-width: 768px) {
  .header {
    left: 75px;
    padding: 0 15px;
  }

  .header-left h2 {
    font-size: 16px;
  }
}
</style>
