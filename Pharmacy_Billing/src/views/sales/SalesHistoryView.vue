<template>
  <div class="container-fluid mt-0">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">Purchase Management</h4>

      <CustomButton label="+ Add Purchase" variant="success" @click="openAddModal" />
    </div>

    <CustomTable title="Purchase List" :columns="columns" :rows="customers">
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
          v-if="row.balance !== '₹0'"
          label="Pay"
          variant="success"
          size="sm"
          @click="payCustomer(row)"
        />
      </template>
    </CustomTable>

    <!-- Add Purchase Modal -->
    <div v-if="showAddModal" class="modal-backdrop-custom">
      <div class="modal-box">
        <div class="modal-header-custom">
          <h5 class="mb-0">Add Purchase</h5>
          <button class="btn-close" @click="closeAddModal"></button>
        </div>

        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Invoice No</label>
            <input v-model="purchaseForm.invoiceno" type="text" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Supplier</label>
            <input v-model="purchaseForm.supplier" type="text" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Date</label>
            <input v-model="purchaseForm.date" type="date" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Total Amount</label>
            <input v-model="purchaseForm.totalamount" type="number" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Paid</label>
            <input v-model="purchaseForm.paid" type="number" class="form-control" />
          </div>
        </div>

        <div class="modal-footer-custom">
          <CustomButton label="Cancel" variant="secondary" @click="closeAddModal" />
          <CustomButton label="Save Purchase" variant="success" @click="savePurchase" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import CustomTable from '../../components/custom-component/Custom-Table.vue'
import CustomButton from '../../components/custom-component/Custom-Button.vue'

const showAddModal = ref(false)

const columns = [
  { key: 'invoiceno', label: 'Invoice No' },
  { key: 'supplier', label: 'Supplier' },
  { key: 'date', label: 'Date' },
  { key: 'totalamount', label: 'Total Amount' },
  { key: 'paid', label: 'Paid' },
  { key: 'balance', label: 'Balance' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

const customers = ref([
  {
    invoiceno: '001',
    supplier: 'Ravi Kumar',
    date: '2023-10-01',
    totalamount: '₹5,200',
    paid: '₹4,700',
    balance: '₹500',
    status: 'Due',
  },
])

const purchaseForm = reactive({
  invoiceno: '',
  supplier: '',
  date: '',
  totalamount: '',
  paid: '',
})

const openAddModal = () => {
  showAddModal.value = true
}

const closeAddModal = () => {
  showAddModal.value = false
}

const savePurchase = () => {
  const total = Number(purchaseForm.totalamount)
  const paid = Number(purchaseForm.paid)
  const balance = total - paid

  customers.value.push({
    invoiceno: purchaseForm.invoiceno,
    supplier: purchaseForm.supplier,
    date: purchaseForm.date,
    totalamount: `₹${total}`,
    paid: `₹${paid}`,
    balance: `₹${balance}`,
    status: balance > 0 ? 'Due' : 'Paid',
  })

  purchaseForm.invoiceno = ''
  purchaseForm.supplier = ''
  purchaseForm.date = ''
  purchaseForm.totalamount = ''
  purchaseForm.paid = ''

  closeAddModal()
}

const viewCustomer = (row) => {
  console.log('View', row)
}

const payCustomer = (row) => {
  console.log('Pay', row)
}
</script>

<style scoped>
.modal-backdrop-custom {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
}

.modal-box {
  background: #fff;
  width: 500px;
  max-width: 95%;
  border-radius: 10px;
  overflow: hidden;
}

.modal-header-custom,
.modal-footer-custom {
  padding: 14px 16px;
  border-bottom: 1px solid #dee2e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-footer-custom {
  border-bottom: 0;
  border-top: 1px solid #dee2e6;
  justify-content: flex-end;
  gap: 8px;
}

.modal-body-custom {
  padding: 16px;
}
</style>
