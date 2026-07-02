<template>
  <aside class="sidebar">
    <div class="sidebar-logo">
      <h2>💊 Pharmacy</h2>
      <p>Admin Panel</p>
    </div>

    <nav class="sidebar-menu">
      <router-link to="/admin/dashboard"> Dashboard </router-link>
      <router-link to="/admin/medicines"> Medicines </router-link>
      <router-link to="/admin/stock-management"> stock Management</router-link>
      <router-link to="/admin/customers"> Customers </router-link>
      <router-link to="/admin/reports"> Reports </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: 50px;
  left: 0;
  width: 240px;
  height: calc(100vh - 70px);
  background: #1e293b;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-right: 1px solid #334155;
}

.sidebar-logo {
  padding: 25px 20px;
  border-bottom: 1px solid #334155;
}

.sidebar-logo h2 {
  color: white;
  font-size: 22px;
  font-weight: 700;
}

.sidebar-logo p {
  color: #94a3b8;
  font-size: 13px;
  margin-top: 5px;
}

.sidebar-menu {
  display: flex;
  flex-direction: column;
  padding-top: 15px;
}

.sidebar-menu a {
  color: #e2e8f0;
  text-decoration: none;
  padding: 14px 22px;
  margin: 4px 12px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  transition: 0.3s;
}

.sidebar-menu a:hover {
  background: #334155;
  color: white;
}

.router-link-active {
  background: #2563eb;
  color: white;
}
</style>
