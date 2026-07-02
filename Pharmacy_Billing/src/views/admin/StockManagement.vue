<template>
  <div class="manage-stock-page">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h2>Manage Stock</h2>
        <p>Pharmacy Inventory Management</p>
      </div>

      <div class="header-buttons">
        <button class="btn-primary">+ Add Medicine</button>
        <button class="btn-secondary">Export Excel</button>
      </div>
    </div>

    <!-- Stock Summary Cards -->
    <div class="summary-cards">
      <div class="card">
        <h3>Total Medicines</h3>
        <p>{{ summary.totalMedicines }}</p>
      </div>

      <div class="card">
        <h3>Total Stock Value</h3>
        <p>₹ {{ summary.totalValue }}</p>
      </div>

      <div class="card low-stock">
        <h3>Low Stock</h3>
        <p>{{ summary.lowStock }}</p>
      </div>

      <div class="card expired">
        <h3>Expired</h3>
        <p>{{ summary.expired }}</p>
      </div>
    </div>

    <!-- Search & Filters -->
    <div class="filters-section">
      <input v-model="search" type="text" placeholder="Search medicine..." class="search-input" />

      <select v-model="selectedCategory">
        <option value="">All Categories</option>
        <option value="Tablet">Tablet</option>
        <option value="Syrup">Syrup</option>
        <option value="Injection">Injection</option>
      </select>

      <select v-model="stockStatus">
        <option value="">Stock Status</option>
        <option value="In Stock">In Stock</option>
        <option value="Low Stock">Low Stock</option>
        <option value="Expired">Expired</option>
      </select>

      <button class="btn-filter">Search</button>
    </div>

    <!-- Medicine Stock Table -->
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Medicine</th>
            <th>Category</th>
            <th>Batch No</th>
            <th>Expiry</th>
            <th>Purchase</th>
            <th>MRP</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="medicine in paginatedMedicines" :key="medicine.id">
            <td>{{ medicine.id }}</td>

            <td>
              <div class="medicine-info">
                <strong>{{ medicine.name }}</strong>
                <small>{{ medicine.barcode }}</small>
              </div>
            </td>

            <td>{{ medicine.category }}</td>

            <td>{{ medicine.batch }}</td>

            <td>{{ medicine.expiry }}</td>

            <td>₹ {{ medicine.purchase }}</td>

            <td>₹ {{ medicine.mrp }}</td>

            <td>{{ medicine.stock }}</td>

            <td>
              <span class="status" :class="getStatusClass(medicine.status)">
                {{ medicine.status }}
              </span>
            </td>

            <td>
              <button class="action-btn view">View</button>
              <button class="action-btn edit">Edit</button>
              <button class="action-btn delete">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="pagination">
      <button :disabled="currentPage === 1" @click="currentPage--">Prev</button>

      <span> Page {{ currentPage }} of {{ totalPages }} </span>

      <button :disabled="currentPage === totalPages" @click="currentPage++">Next</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const search = ref('')
const selectedCategory = ref('')
const stockStatus = ref('')
const currentPage = ref(1)
const itemsPerPage = 5

const summary = ref({
  totalMedicines: 120,
  totalValue: 250000,
  lowStock: 8,
  expired: 3,
})

const medicines = ref([
  {
    id: 1,
    name: 'Paracetamol 500mg',
    barcode: '890123456',
    category: 'Tablet',
    batch: 'PCM001',
    expiry: '12/2026',
    purchase: 40,
    mrp: 55,
    stock: 120,
    status: 'In Stock',
  },
  {
    id: 2,
    name: 'Amoxicillin',
    barcode: '890223456',
    category: 'Capsule',
    batch: 'AMX002',
    expiry: '08/2025',
    purchase: 80,
    mrp: 110,
    stock: 10,
    status: 'Low Stock',
  },
  {
    id: 3,
    name: 'Cough Syrup',
    barcode: '890323456',
    category: 'Syrup',
    batch: 'CS003',
    expiry: '02/2024',
    purchase: 60,
    mrp: 90,
    stock: 0,
    status: 'Expired',
  },
])

const filteredMedicines = computed(() => {
  return medicines.value.filter((medicine) => {
    const matchesSearch = medicine.name.toLowerCase().includes(search.value.toLowerCase())

    const matchesCategory = !selectedCategory.value || medicine.category === selectedCategory.value

    const matchesStatus = !stockStatus.value || medicine.status === stockStatus.value

    return matchesSearch && matchesCategory && matchesStatus
  })
})

const totalPages = computed(() => {
  return Math.ceil(filteredMedicines.value.length / itemsPerPage)
})

const paginatedMedicines = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage

  const end = start + itemsPerPage

  return filteredMedicines.value.slice(start, end)
})

const getStatusClass = (status) => {
  if (status === 'In Stock') {
    return 'green'
  }

  if (status === 'Low Stock') {
    return 'orange'
  }

  if (status === 'Expired') {
    return 'red'
  }

  return ''
}
</script>

<style scoped>
.manage-stock-page {
  padding: 20px;
  background: #f5f7fb;
  min-height: 100vh;
}

/* Header */

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
}

.header-buttons {
  display: flex;
  gap: 10px;
}

.btn-primary,
.btn-secondary,
.btn-filter {
  padding: 10px 16px;
  border: none;
  cursor: pointer;
  border-radius: 6px;
}

.btn-primary {
  background: #2563eb;
  color: white;
}

.btn-secondary {
  background: #e5e7eb;
}

.btn-filter {
  background: #16a34a;
  color: white;
}

/* Cards */

.summary-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-bottom: 20px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 10px;
}

.card h3 {
  margin-bottom: 10px;
}

.card p {
  font-size: 24px;
  font-weight: bold;
}

.low-stock {
  border-left: 5px solid orange;
}

.expired {
  border-left: 5px solid red;
}

/* Filters */

.filters-section {
  background: white;
  padding: 15px;
  border-radius: 10px;
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.search-input,
select {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

/* Table */

.table-container {
  background: white;
  border-radius: 10px;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #f3f4f6;
}

th,
td {
  padding: 14px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.medicine-info {
  display: flex;
  flex-direction: column;
}

.status {
  padding: 6px 10px;
  border-radius: 20px;
  font-size: 12px;
  color: white;
}

.green {
  background: green;
}

.orange {
  background: orange;
}

.red {
  background: red;
}

.action-btn {
  padding: 6px 10px;
  margin-right: 5px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
  color: white;
}

.view {
  background: #2563eb;
}

.edit {
  background: #16a34a;
}

.delete {
  background: #dc2626;
}

/* Pagination */

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 15px;
  align-items: center;
}

.pagination button {
  padding: 8px 14px;
  border: none;
  background: #2563eb;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}

.pagination button:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}
</style>
