<template>
  <div class="container-fluid mt-0">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="mb-0">👥 Customers</h4>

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

    <!-- Add Customer Modal -->
    <div v-if="showAddModal" class="modal-backdrop-custom">
      <div class="modal-card">
        <div class="modal-header-custom">
          <h5 class="mb-0">Add Customer</h5>
          <button class="btn-close" @click="closeAddModal"></button>
        </div>

        <div class="modal-body-custom">
          <div class="mb-3">
            <label class="form-label">Name</label>
            <input v-model="newCustomer.name" type="text" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Mobile</label>
            <input v-model="newCustomer.mobile" type="text" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Total Purchase</label>
            <input v-model="newCustomer.totalPurchase" type="text" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Due</label>
            <input v-model="newCustomer.due" type="text" class="form-control" />
          </div>

          <div class="mb-3">
            <label class="form-label">Status</label>
            <select v-model="newCustomer.status" class="form-select">
              <option value="Due">Due</option>
              <option value="Clear">Clear</option>
            </select>
          </div>
        </div>

        <div class="modal-footer-custom">
          <button class="btn btn-secondary me-2" @click="closeAddModal">Cancel</button>
          <button class="btn btn-success" @click="addCustomer">Save</button>
        </div>
      </div>
    </div>

    <!-- View Customer Modal -->
    <div v-if="showViewModal" class="modal-backdrop-custom">
      <div class="modal-card">
        <div class="modal-header-custom">
          <h5 class="mb-0">Customer Details</h5>
          <button class="btn-close" @click="closeViewModal"></button>
        </div>

        <div class="modal-body-custom">
          <p><strong>Name:</strong> {{ selectedCustomer.name }}</p>
          <p><strong>Mobile:</strong> {{ selectedCustomer.mobile }}</p>
          <p><strong>Total Purchase:</strong> {{ selectedCustomer.totalPurchase }}</p>
          <p><strong>Due:</strong> {{ selectedCustomer.due }}</p>
          <p><strong>Status:</strong> {{ selectedCustomer.status }}</p>
        </div>

        <div class="modal-footer-custom">
          <button class="btn btn-secondary" @click="closeViewModal">Close</button>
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
const showViewModal = ref(false)
const selectedCustomer = ref({})

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'totalPurchase', label: 'Total Purchase' },
  { key: 'due', label: 'Due' },
  { key: 'status', label: 'Status' },
  { key: 'action', label: 'Action' },
]

const customers = ref([
  {
    name: 'Ravi Kumar',
    mobile: '9876543210',
    totalPurchase: '₹5,200',
    due: '₹500',
    status: 'Due',
  },
  {
    name: 'Suresh',
    mobile: '9123456780',
    totalPurchase: '₹2,100',
    due: '₹0',
    status: 'Clear',
  },
])

const newCustomer = reactive({
  name: '',
  mobile: '',
  totalPurchase: '',
  due: '',
  status: 'Clear',
})

function openAddModal() {
  showAddModal.value = true
}

function closeAddModal() {
  showAddModal.value = false
}

function addCustomer() {
  customers.value.push({
    name: newCustomer.name,
    mobile: newCustomer.mobile,
    totalPurchase: newCustomer.totalPurchase,
    due: newCustomer.due,
    status: newCustomer.status,
  })

  newCustomer.name = ''
  newCustomer.mobile = ''
  newCustomer.totalPurchase = ''
  newCustomer.due = ''
  newCustomer.status = 'Clear'

  closeAddModal()
}

function viewCustomer(row) {
  selectedCustomer.value = row
  showViewModal.value = true
}

function closeViewModal() {
  showViewModal.value = false
}
</script>

<style scoped>
.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
}

.modal-card {
  width: 430px;
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

.modal-header-custom {
  background: #0d6efd;
  color: white;
  padding: 14px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-body-custom {
  padding: 18px;
}

.modal-footer-custom {
  padding: 12px 18px;
  text-align: right;
  border-top: 1px solid #ddd;
}
</style>
