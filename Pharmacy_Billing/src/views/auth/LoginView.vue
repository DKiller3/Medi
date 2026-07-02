<template>
  <div class="login-page">
    <div class="login-container">
      <!-- LEFT SECTION -->
      <div class="left-section">
        <div class="overlay">
          <div class="content">
            <h1>💊 PharmaCare</h1>
            <h2>Smart Pharmacy Management</h2>
            <p>
              Manage medicine inventory, billing, prescriptions, customer orders and pharmacy
              operations from one place.
            </p>
          </div>
        </div>
      </div>

      <!-- RIGHT SECTION -->
      <div class="right-section">
        <div class="login-card">
          <!-- ROLE TABS -->
          <div class="role-tabs">
            <button type="button" :class="{ active: role === 'Admin' }" @click="role = 'Admin'">
              Admin
            </button>

            <button type="button" :class="{ active: role === 'Sales' }" @click="role = 'Sales'">
              Sales
            </button>
          </div>

          <!-- ADMIN FORM -->
          <form v-if="role === 'Admin'" @submit.prevent="adminLogin">
            <div class="input-group">
              <input type="email" v-model="admin.email" placeholder="Admin Email" />
            </div>

            <div class="input-group">
              <input type="password" v-model="admin.password" placeholder="Admin Password" />
            </div>

            <button class="login-btn">Login as Admin</button>
          </form>

          <!-- SALES FORM -->
          <form v-if="role === 'Sales'" @submit.prevent="salesLogin">
            <div class="input-group">
              <input type="email" v-model="sales.email" placeholder="Sales Email" />
            </div>

            <div class="input-group">
              <input type="password" v-model="sales.password" placeholder="Sales Password" />
            </div>

            <div class="input-group">
              <input type="text" v-model="sales.employeeCode" placeholder="Employee Code" />
            </div>

            <button class="login-btn">Login as Sales</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PharmacyLogin',

  data() {
    return {
      role: 'Admin',

      admin: {
        email: '',
        password: '',
      },

      sales: {
        email: '',
        password: '',
        employeeCode: '',
      },
    }
  },

  methods: {
    adminLogin() {
      if (!this.admin.email || !this.admin.password) {
        alert('Please fill all Admin fields')
        return
      }

      alert('Admin Login Success')
      this.$router.push('/admin/dashboard')
    },

    salesLogin() {
      if (!this.sales.email || !this.sales.password || !this.sales.employeeCode) {
        alert('Please fill all Sales fields')
        return
      }

      alert('Sales Login Success')
      this.$router.push('/sales/dashboard')
    },

    login() {
      if (this.role === 'Admin') {
        this.$router.push('/admin/dashboard')
      } else {
        this.$router.push('/sales/dashboard')
      }
    },
  },
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.login-container {
  width: 95%;
  max-width: 1250px;
  min-height: 90vh;
  display: flex;
  background: white;
  border-radius: 25px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

/* LEFT */

.left-section {
  flex: 1;
  background: url('https://images.unsplash.com/photo-1576671081837-49000212a370?w=1400')
    center/cover;
}

.overlay {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(14, 165, 233, 0.85), rgba(16, 185, 129, 0.8));
  display: flex;
  align-items: flex-end;
}

.content {
  padding: 50px;
  color: white;
}

.content h1 {
  font-size: 48px;
  margin-bottom: 10px;
}

.content h2 {
  font-size: 30px;
  margin-bottom: 15px;
}

.content p {
  max-width: 450px;
  line-height: 1.8;
}

/* RIGHT */

.right-section {
  width: 500px;
  background: #e3e8f6;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
}

.login-card {
  width: 100%;
  max-width: 400px;
}

.title {
  text-align: center;
  margin-bottom: 20px;
  color: #334155;
}

/* TABS */

.role-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
}

.role-tabs button {
  flex: 1;
  height: 50px;
  border: none;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  font-weight: 700;
  transition: 0.3s;
}

.role-tabs button.active {
  background: #0ea5e9;
  color: white;
}

/* INPUT */

.input-group {
  margin-bottom: 16px;
}

.input-group input {
  width: 100%;
  height: 54px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 0 15px;
  outline: none;
  font-size: 14px;
}

.input-group input:focus {
  border-color: #0ea5e9;
}

/* BUTTON */

.login-btn {
  width: 100%;
  height: 55px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #0ea5e9, #10b981);
  color: white;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

/* MOBILE */

@media (max-width: 768px) {
  .login-container {
    width: 100%;
    min-height: 100vh;
    flex-direction: column;
    border-radius: 0;
  }

  .left-section {
    height: 250px;
    flex: none;
  }

  .content {
    padding: 25px;
  }

  .content h1 {
    font-size: 28px;
  }

  .content h2 {
    font-size: 22px;
  }

  .right-section {
    width: 100%;
    padding: 25px;
  }

  .login-card {
    max-width: 100%;
  }
}
</style>
