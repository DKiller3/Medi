<template>
  <div class="dashboard">
    <!-- PAGE HEADER -->

    <div class="page-header">
      <div>
        <h1>Pharmacy Dashboard</h1>
        <p>Welcome back Admin 👋</p>
      </div>

      <div class="date-box">
        {{ currentDate }}
      </div>
    </div>

    <!-- TOP CARDS -->

    <div class="cards">
      <div class="card sales">
        <div class="card-content">
          <h3>Total Sales</h3>
          <h2>₹ 1,25,000</h2>
        </div>

        <div class="card-icon">💰</div>
      </div>

      <div class="card medicine">
        <div class="card-content">
          <h3>Total Medicines</h3>
          <h2>1,250</h2>
        </div>

        <div class="card-icon">💊</div>
      </div>

      <div class="card stock">
        <div class="card-content">
          <h3>Low Stock</h3>
          <h2>15</h2>
        </div>

        <div class="card-icon">📦</div>
      </div>

      <div class="card customer">
        <div class="card-content">
          <h3>Total Customers</h3>
          <h2>850</h2>
        </div>

        <div class="card-icon">👥</div>
      </div>
    </div>

    <!-- CONTENT SECTION -->

    <div class="dashboard-grid">
      <!-- RECENT SALES -->

      <div class="panel">
        <div class="panel-header">
          <h2>Recent Sales</h2>
        </div>

        <table>
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>#INV001</td>
              <td>Raj Kumar</td>
              <td>₹ 1,250</td>
              <td>
                <span class="status success"> Paid </span>
              </td>
            </tr>

            <tr>
              <td>#INV002</td>
              <td>Arun</td>
              <td>₹ 850</td>
              <td>
                <span class="status pending"> Pending </span>
              </td>
            </tr>

            <tr>
              <td>#INV003</td>
              <td>Priya</td>
              <td>₹ 2,400</td>
              <td>
                <span class="status success"> Paid </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- LOW STOCK -->

      <div class="panel">
        <div class="panel-header">
          <h2>Low Stock Medicines</h2>
        </div>

        <ul class="stock-list">
          <li>
            <span>Paracetamol</span>
            <span class="qty">5 Left</span>
          </li>

          <li>
            <span>Dolo 650</span>
            <span class="qty">3 Left</span>
          </li>

          <li>
            <span>Vitamin C</span>
            <span class="qty">7 Left</span>
          </li>

          <li>
            <span>Amoxicillin</span>
            <span class="qty">2 Left</span>
          </li>
        </ul>
      </div>
      <div class="cards">
        <div class="card sales">
          <div class="card-content">
            <h3>Total Sales</h3>
            <h2>₹ 1,25,000</h2>
          </div>

          <div class="card-icon">💰</div>
        </div>

        <div class="card medicine">
          <div class="card-content">
            <h3>Total Medicines</h3>
            <h2>1,250</h2>
          </div>

          <div class="card-icon">💊</div>
        </div>

        <div class="card stock">
          <div class="card-content">
            <h3>Low Stock</h3>
            <h2>15</h2>
          </div>

          <div class="card-icon">📦</div>
        </div>

        <div class="card customer">
          <div class="card-content">
            <h3>Total Customers</h3>
            <h2>850</h2>
          </div>

          <div class="card-icon">👥</div>
        </div>
      </div>

      <!-- CONTENT SECTION -->

      <div class="dashboard-grid">
        <!-- RECENT SALES -->

        <div class="panel">
          <div class="panel-header">
            <h2>Recent Sales</h2>
          </div>

          <table>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>#INV001</td>
                <td>Raj Kumar</td>
                <td>₹ 1,250</td>
                <td>
                  <span class="status success"> Paid </span>
                </td>
              </tr>

              <tr>
                <td>#INV002</td>
                <td>Arun</td>
                <td>₹ 850</td>
                <td>
                  <span class="status pending"> Pending </span>
                </td>
              </tr>

              <tr>
                <td>#INV003</td>
                <td>Priya</td>
                <td>₹ 2,400</td>
                <td>
                  <span class="status success"> Paid </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- LOW STOCK -->

        <div class="panel">
          <div class="panel-header">
            <h2>Low Stock Medicines</h2>
          </div>

          <ul class="stock-list">
            <li>
              <span>Paracetamol</span>
              <span class="qty">5 Left</span>
            </li>

            <li>
              <span>Dolo 650</span>
              <span class="qty">3 Left</span>
            </li>

            <li>
              <span>Vitamin C</span>
              <span class="qty">7 Left</span>
            </li>

            <li>
              <span>Amoxicillin</span>
              <span class="qty">2 Left</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const currentDate = new Date().toLocaleDateString('en-IN', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

/* HEADER */

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 25px;
}

.page-header h1 {
  font-size: 28px;
  color: #0f172a;
}

.page-header p {
  margin-top: 5px;
  color: #64748b;
}

.date-box {
  background: white;

  padding: 12px 18px;

  border-radius: 10px;

  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);

  font-weight: 600;
}

/* CARDS */

.cards {
  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));

  gap: 20px;

  margin-bottom: 30px;
}

.card {
  background: white;

  border-radius: 12px;

  padding: 22px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.card h3 {
  font-size: 15px;
  color: #64748b;

  margin-bottom: 8px;
}

.card h2 {
  font-size: 28px;
  color: #0f172a;
}

.card-icon {
  font-size: 42px;
}

.sales {
  border-left: 5px solid #22c55e;
}

.medicine {
  border-left: 5px solid #3b82f6;
}

.stock {
  border-left: 5px solid #ef4444;
}

.customer {
  border-left: 5px solid #f59e0b;
}

/* GRID */

.dashboard-grid {
  display: grid;

  grid-template-columns: 2fr 1fr;

  gap: 20px;
}

/* PANELS */

.panel {
  background: white;

  border-radius: 12px;

  padding: 20px;

  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.panel-header {
  margin-bottom: 20px;
}

.panel-header h2 {
  font-size: 20px;
  color: #0f172a;
}

/* TABLE */

table {
  width: 100%;

  border-collapse: collapse;
}

table th {
  background: #f1f5f9;

  padding: 12px;

  text-align: left;

  font-size: 14px;
}

table td {
  padding: 14px 12px;

  border-bottom: 1px solid #e2e8f0;
}

/* STATUS */

.status {
  padding: 5px 10px;

  border-radius: 20px;

  font-size: 12px;

  font-weight: 600;
}

.success {
  background: #dcfce7;
  color: #15803d;
}

.pending {
  background: #fef3c7;
  color: #b45309;
}

/* STOCK LIST */

.stock-list {
  list-style: none;
}

.stock-list li {
  display: flex;
  justify-content: space-between;

  padding: 14px 0;

  border-bottom: 1px solid #e2e8f0;
}

.qty {
  color: #ef4444;
  font-weight: 600;
}

/* MOBILE */

@media (max-width: 992px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;

    gap: 15px;
  }

  .cards {
    grid-template-columns: 1fr;
  }

  table {
    font-size: 13px;
  }
}
</style>
