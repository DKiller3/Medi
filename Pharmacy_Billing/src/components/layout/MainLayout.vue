<template>
  <div class="layout">
    <!-- SIDEBAR -->

    <AdminSidebar v-if="role === 'admin'" />

    <SalesSidebar v-else />

    <!-- MAIN SECTION -->

    <div class="main-container">
      <!-- FIXED HEADER -->

      <Header />

      <!-- SCROLLABLE CONTENT -->

      <div class="content-wrapper">
        <main class="page-content">
          <router-view />
        </main>

        <!-- FOOTER -->

        <Footer />
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from './Header.vue'

import Footer from './Footer.vue'

import AdminSidebar from './AdminSidebar.vue'

import SalesSidebar from './SalesSidebar.vue'

const user = JSON.parse(localStorage.getItem('user'))

const role = user?.role
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
  background: #f1f5f9;
}

.main-container {
  margin-left: 70px; /* sidebar width */
  width: calc(100% - 70px);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  margin-top: 55px; /* header height */
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  height: calc(100vh - 55px);
}

.page-content {
  flex: 1;
  padding: 20px;
}
</style>
