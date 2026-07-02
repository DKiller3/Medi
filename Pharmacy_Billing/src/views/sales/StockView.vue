<template>
  <div class="container-fluid mt-0">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Stock Management</h4>
      <CustomButton label="+ Add Customer" variant="success" @click="openAddModal" />
    </div>
    <CustomTable title="Customer List" :columns="columns" :rows="customers">
      <template #status="{ row }">
        <span class="badge" :class="row.status === 'Due' ? 'bg-warning' : 'bg-success'">
          {{ row.status }}
        </span>
      </template>

      <template #action="{ row }">
        <CustomButton
          label="View"
          variant="success"
          size="sm"
          class="me-1"
          @click="viewCustomer(row)"
        />

        <CustomButton
          v-if="row.due !== '₹0'"
          label="Pay"
          variant="success"
          size="sm"
          @click="payCustomer(row)"
        />
      </template>
    </CustomTable>
  </div>
</template>
<script setup>
import { reactive, ref } from 'vue'
import CustomTable from '../../components/custom-component/Custom-Table.vue'
import CustomButton from '../../components/custom-component/Custom-Button.vue'

const showAddModal = ref(false)
const showViewModal = ref(false)
const selectedCustomer = ref({})

const columns = [
  { key: 'medicine', label: 'Medicine' },
  { key: 'batchno', label: 'Batch No' },
  { key: 'category', label: 'Category' },
  { key: 'ecpirydate', label: 'Ecpiry Date' },
  { key: 'stockqty', label: 'Stock Qty' },
  { key: 'reorderlevel', label: 'Reorder Level' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

const customers = ref([
  {
    medicine: 'Paracetamol 500mg',
    batchno: 'BCH-102',
    category: 'Pain Relief',
    ecpirydate: '2024-10-01',
    stockqty: 100,
    reorderlevel: 20,
    status: 'Due',
    action: 'Pay',
  },
  {
    medicine: 'Ibuprofen 200mg',
    batchno: 'BCH-102',
    category: 'Tablet',
    ecpirydate: '2024-12-01',
    stockqty: 120,
    reorderlevel: 20,
    status: 'Due',
    action: 'Pay',
  },
])
</script>
