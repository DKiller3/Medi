<template>
  <div class="container-fluid mt-0">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Billing Table</h4>
      <CustomButton label="+ Add Billing" variant="success" @click="openAddModal" />
    </div>
    <CustomTable title="Billing Table" :columns="columns" :rows="customers">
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
import { useRouter } from 'vue-router'
import CustomTable from '../../components/custom-component/Custom-Table.vue'
import CustomButton from '../../components/custom-component/Custom-Button.vue'

const showAddModal = ref(false)
const showViewModal = ref(false)
const selectedCustomer = ref({})
const router = useRouter()

const columns = [
  { key: 'medicine', label: 'Medicine' },
  { key: 'batch', label: 'Batch' },
  { key: 'expiry', label: 'Expiry' },
  { key: 'mrp', label: 'MRP' },
  { key: 'rate', label: 'Rate' },
  { key: 'qty', label: 'Quantity' },
  { key: 'disc%', label: 'Discount (%)' },
  { key: 'gst%', label: 'GST (%)' },
  { key: 'amount', label: 'Amount' },
  { key: 'action', label: 'Action' },
]

const customers = ref([
  {
    medicine: 'Paracetamol 500mg',
    batch: 'B001',
    expiry: '2023-12-31',
    mrp: '₹10',
    rate: '₹8',
    qty: 2,
    'disc%': 20,
    'gst%': 18,
    amount: '₹16',
  },
  {
    medicine: 'Ibuprofen 200mg',
    batch: 'B002',
    expiry: '2023-11-30',
    mrp: '₹15',
    rate: '₹12',
    qty: 1,
    'disc%': 20,
    'gst%': 18,
    amount: '₹12',
  },
])

const newCustomer = reactive({
  medicine: 'Paracetamol 500mg',
  batch: 'B001',
  expiry: '2023-12-31',
  mrp: '₹10',
  rate: '₹8',
  qty: 2,
  'disc%': 20,
  'gst%': 18,
  amount: '₹16',
})
const openAddModal = () => {
  router.push('/sales/add-billing')
}
</script>
