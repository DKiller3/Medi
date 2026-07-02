<template>
  <aside class="sidebar">
    <router-link to="/sales/dashboard">
      <i class="bi bi-speedometer2"></i>
    </router-link>

    <router-link to="/sales/billing">
      <i class="bi bi-receipt"></i>
    </router-link>

    <router-link to="/sales/customers">
      <i class="bi bi-people-fill"></i>
    </router-link>

    <router-link to="/sales/history">
      <i class="bi bi-clock-history"></i>
    </router-link>

    <router-link to="/sales/stock">
      <i class="bi bi-box-seam"></i>
    </router-link>

    <router-link to="/sales/medicine-lookup">
      <i class="bi bi-search"></i>
    </router-link>

    <router-link to="/sales/return-product">
      <i class="bi bi-arrow-return-left"></i>
    </router-link>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: 10px;
  left: 15px;
  width: 70px;
  height: 93vh;
  background: #250454;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 10px;
  gap: 10px;
  border-radius: 12px;
}

.sidebar a {
  width: 50px;
  height: 50px;
  color: white;
  text-decoration: none;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.sidebar a i {
  font-size: 24px;
}

.sidebar a:hover {
  background: #522294;
}

.sidebar .router-link-active {
  background: #491b8a;
}
</style>
