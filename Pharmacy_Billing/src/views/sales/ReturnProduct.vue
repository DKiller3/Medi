<template>
  <div class="container-fluid mt-0">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">🔄 Return Medicine</h4>
      <CustomButton label="+ Add Customer" variant="success" @click="openAddModal" />
    </div>
    <CustomTable title="Returns History" :columns="columns" :rows="customers">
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
  { key: 'customer', label: 'Customer' },
  { key: 'product', label: 'Product' },
  { key: 'qty', label: 'Quantity' },
  { key: 'amount', label: 'Amount' },
  { key: 'reason', label: 'Reason' },
  { key: 'date', label: 'Date' },
]

const customers = ref([
  {
    customer: 'John Doe',
    product: 'Paracetamol 500mg',
    qty: 2,
    amount: '₹100',
    reason: 'Damaged',
    date: '2023-10-15',
  },
  {
    customer: 'Jane Smith',
    product: 'Ibuprofen 200mg',
    qty: 1,
    amount: '₹80',
    reason: 'Expired',
    date: '2023-10-14',
  },
])

const newCustomer = reactive({
  customer: 'Abilesh',
  product: 'Ibuprofen 200mg',
  qty: '2',
  amount: '₹80',
  reason: 'Damaged',
  date: '2023-10-15',
})
</script>
