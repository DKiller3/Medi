<template>
  <div class="container-fluid mt-3">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4>Add Billing</h4>
      <CustomButton label="Back" variant="success" @click="goBack" />
    </div>

    <!-- Medicine Form + Customer Info -->
    <div class="row mb-3 align-items-stretch">
      <!-- Medicine Form -->
      <div class="col-md-8 d-flex flex-column">
        <CustomCard title="Medicine Form" class="h-100">
          <div class="row">
            <div class="col-md-3 mb-3">
              <label>Medicine Name</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-3 mb-3">
              <label>Batch</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-3 mb-3">
              <label>Expiry</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-3 mb-3">
              <label>MRP</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-3 mb-3">
              <label>Rate</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-3 mb-3">
              <label>Qty</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-3 mb-3">
              <label>Disc%</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-3 mb-3">
              <label>GST</label>
              <input type="text" class="form-control" />
            </div>
          </div>
          <template #footer>
            <div class="d-flex justify-content-end">
              <CustomButton label="Add Item" variant="success" />
            </div>
          </template>
        </CustomCard>
      </div>

      <!-- Customer Info -->
      <div class="col-md-4 d-flex flex-column">
        <CustomCard title="Customer Details" class="h-100">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label>Phone</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-6 mb-3">
              <label>Patient Name</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-6 mb-3">
              <label>Age / Gender</label>
              <input type="text" class="form-control" />
            </div>
            <div class="col-md-6 mb-3">
              <label>Address</label>
              <input type="text" class="form-control" />
            </div>
          </div>
        </CustomCard>
      </div>
    </div>

    <!-- Billing Table + Amount Details -->
    <div class="row align-items-stretch">
      <!-- Billing Table -->
      <div class="col-md-8 d-flex flex-column">
        <CustomTable title="Billing List" :columns="columns" :rows="customers" class="h-100">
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

      <!-- Amount Details -->
      <div class="col-md-4 d-flex flex-column">
        <CustomCard title="Amount Details" class="h-100">
          <table class="table table-bordered table-sm">
            <tbody>
              <tr>
                <td>Subtotal</td>
                <td class="text-end">₹500</td>
              </tr>
              <tr>
                <td>Discount</td>
                <td class="text-end text-danger">- ₹20</td>
              </tr>
              <tr>
                <td>GST</td>
                <td class="text-end">₹3</td>
              </tr>
              <tr class="table-success fw-bold">
                <td>Grand Total</td>
                <td class="text-end">₹483</td>
              </tr>
            </tbody>
            <CustomDropdown
              label="Payment Method"
              placeholder="Select Payment Method"
              v-model="paymentMethod"
              :options="paymentOptions"
            />
            <div v-if="paymentMethod === 'UPI'" class="mt-3">
              <input type="text" class="form-control" placeholder="Enter UPI ID" />
            </div>
          </table>
          <template #footer>
            <button class="btn btn-success w-100">Save Bill</button>
          </template>
        </CustomCard>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import CustomTable from '../../components/custom-component/Custom-Table.vue'
import CustomButton from '../../components/custom-component/Custom-Button.vue'
import CustomCard from '../../components/custom-component/Custom-Card.vue'
import CustomDropdown from '../../components/custom-component/Custom-Dropdown.vue'

const router = useRouter()
const selectedCustomer = ref({})
const paymentMethod = ref('')

const paymentOptions = [
  { value: 'Cash', label: 'Cash' },
  { value: 'UPI', label: 'UPI' },
  { value: 'Card', label: 'Card' },
  { value: 'BankTransfer', label: 'Bank Transfer' },
]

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

const goBack = () => router.back()

const viewCustomer = (row) => {
  selectedCustomer.value = row
  console.log('Viewing customer:', row)
}

const payCustomer = (row) => {
  console.log('Processing payment for:', row)
}
</script>
