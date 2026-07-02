<template>
  <div class="container-fluid mt-3">
    <CustomTable title="Medicine List" :columns="columns" :rows="customers">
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
  { key: 'name', label: 'Name' },
  { key: 'generic', label: 'Generic' },
  { key: 'category', label: 'Category' },
  { key: 'stock', label: 'Stock' },
  { key: 'price', label: 'Price' },
  { key: 'status', label: 'Status' },
]

const customers = ref([
  {
    name: 'Paracetamol 500mg',
    generic: 'Paracetamol',
    category: 'Pain Relief',
    stock: 100,
    price: '₹50',
    status: 'Due',
  },
  {
    name: 'Ibuprofen 200mg',
    generic: 'Ibuprofen',
    category: 'Tablet',
    stock: 120,
    price: '₹80',
    status: 'Due',
  },
])

const newCustomer = reactive({
  name: '',
  mobile: '',
  totalPurchase: '',
  due: '',
  status: 'Clear',
})
</script>
