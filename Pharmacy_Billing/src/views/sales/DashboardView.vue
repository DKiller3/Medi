<template>
  <div class="dashboard-page">
    <!-- SIDEBAR -->

    <!-- MAIN -->
    <main class="main">
      <!-- TOPBAR -->
      <div class="topbar">
        <div class="topbar-left">
          <h4>Dashboard</h4>
          <small>Welcome back, Alex 👋 — Tuesday, 24 June 2026</small>
        </div>

        <div class="topbar-right">
          <div class="topbar-search">
            <i class="bi bi-search"></i>
            <input type="text" placeholder="Search orders, customers…" />
          </div>

          <button class="topbar-icon-btn">
            <i class="bi bi-bell"></i>
            <span class="dot"></span>
          </button>

          <button class="topbar-icon-btn">
            <i class="bi bi-moon"></i>
          </button>
        </div>
      </div>

      <!-- STAT CARDS -->
      <div class="row g-3">
        <div v-for="item in statCards" :key="item.title" class="col-xl-3 col-lg-6 col-md-6">
          <div class="stat-card" :class="item.color">
            <i :class="item.icon" class="stat-icon"></i>

            <div class="stat-label">{{ item.title }}</div>
            <div class="stat-value">{{ item.value }}</div>

            <span class="stat-change" :class="item.down ? 'down' : 'up'">
              <i :class="item.down ? 'bi bi-arrow-down-short' : 'bi bi-arrow-up-short'"></i>
              {{ item.percent }}
            </span>

            <span class="last-month">vs last month</span>
          </div>
        </div>
      </div>

      <!-- CHART ROW -->
      <div class="row g-3">
        <div class="col-lg-8">
          <div class="chart-card h-100">
            <div class="card-header-row">
              <div>
                <div class="card-title">Revenue Overview</div>
                <div class="card-subtitle">Monthly revenue for 2026</div>
              </div>

              <div class="filter-tabs">
                <button
                  v-for="tab in tabs"
                  :key="tab"
                  class="filter-tab"
                  :class="{ active: activeTab === tab }"
                  @click="activeTab = tab"
                >
                  {{ tab }}
                </button>
              </div>
            </div>

            <canvas ref="revenueChartRef" height="100"></canvas>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="chart-card h-100">
            <div class="card-header-row">
              <div>
                <div class="card-title">Order Status</div>
                <div class="card-subtitle">Current breakdown</div>
              </div>
            </div>

            <div class="donut-wrapper">
              <div class="donut-canvas">
                <canvas ref="donutChartRef"></canvas>
              </div>

              <div class="donut-legend">
                <div v-for="item in orderStatus" :key="item.label" class="legend-item">
                  <div class="legend-dot" :style="{ background: item.color }"></div>
                  <span class="legend-label">{{ item.label }}</span>
                  <span class="legend-pct" :style="{ color: item.color }"> {{ item.value }}% </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- TABLE + ACTIVITY -->
      <div class="row g-3">
        <div class="col-lg-8">
          <div class="table-card">
            <div class="card-header-row">
              <div>
                <div class="card-title">Recent Orders</div>
                <div class="card-subtitle">Last 7 days</div>
              </div>

              <a href="#" class="view-link">View all →</a>
            </div>

            <div class="table-responsive">
              <table class="orders-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr v-for="order in orders" :key="order.id">
                    <td class="order-id">{{ order.id }}</td>

                    <td>
                      <div class="customer-cell">
                        <div
                          class="avatar"
                          :style="{ background: order.avatarBg, color: order.avatarColor }"
                        >
                          {{ order.short }}
                        </div>

                        <div>
                          <div class="customer-name">{{ order.customer }}</div>
                          <div class="customer-email">{{ order.email }}</div>
                        </div>
                      </div>
                    </td>

                    <td class="muted-text">{{ order.product }}</td>
                    <td class="amount">{{ order.amount }}</td>

                    <td>
                      <span class="status-badge" :class="order.statusClass">
                        {{ order.status }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="chart-card h-100">
            <div class="card-header-row">
              <div>
                <div class="card-title">Recent Activity</div>
                <div class="card-subtitle">Live updates</div>
              </div>

              <div class="live-dot"></div>
            </div>

            <div v-for="activity in activities" :key="activity.text" class="activity-item">
              <div
                class="activity-icon"
                :style="{ background: activity.bg, color: activity.color }"
              >
                <i :class="activity.icon"></i>
              </div>

              <div>
                <div class="activity-text" v-html="activity.text"></div>
                <div class="activity-time">{{ activity.time }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Chart from 'chart.js/auto'

const revenueChartRef = ref(null)
const donutChartRef = ref(null)

let revenueChart = null
let donutChart = null

const tabs = ['Weekly', 'Monthly', 'Yearly']
const activeTab = ref('Monthly')

const statCards = [
  {
    title: 'Total Revenue',
    value: '$24,850',
    percent: '+12.5%',
    color: 'purple',
    icon: 'bi bi-currency-dollar',
  },
  {
    title: 'Total Orders',
    value: '1,245',
    percent: '+8.2%',
    color: 'green',
    icon: 'bi bi-cart-check',
  },
  {
    title: 'Customers',
    value: '845',
    percent: '+5.1%',
    color: 'blue',
    icon: 'bi bi-people',
  },
  {
    title: 'Conversion',
    value: '3.6%',
    percent: '-0.4%',
    color: 'amber',
    icon: 'bi bi-graph-up',
    down: true,
  },
]

const orderStatus = [
  { label: 'Paid', value: 58, color: '#10B981' },
  { label: 'Pending', value: 24, color: '#F59E0B' },
  { label: 'Processing', value: 13, color: '#3B82F6' },
  { label: 'Cancelled', value: 5, color: '#EF4444' },
]

const orders = [
  {
    id: '#1001',
    customer: 'John Doe',
    email: 'john@email.com',
    product: 'Wireless Headphones',
    amount: '$250',
    status: 'Paid',
    statusClass: 'badge-paid',
    short: 'JD',
    avatarBg: '#ede9fe',
    avatarColor: '#7C3AED',
  },
  {
    id: '#1002',
    customer: 'Raj Kumar',
    email: 'raj@email.com',
    product: 'Smart Watch Pro',
    amount: '$430',
    status: 'Pending',
    statusClass: 'badge-pending',
    short: 'RK',
    avatarBg: '#d1fae5',
    avatarColor: '#065f46',
  },
  {
    id: '#1003',
    customer: 'David Miller',
    email: 'david@email.com',
    product: 'Mechanical Keyboard',
    amount: '$180',
    status: 'Processing',
    statusClass: 'badge-processing',
    short: 'DM',
    avatarBg: '#dbeafe',
    avatarColor: '#1e40af',
  },
  {
    id: '#1004',
    customer: 'Sara Ali',
    email: 'sara@email.com',
    product: 'Gaming Mouse',
    amount: '$95',
    status: 'Paid',
    statusClass: 'badge-paid',
    short: 'SA',
    avatarBg: '#fef3c7',
    avatarColor: '#92400e',
  },
  {
    id: '#1005',
    customer: 'Paul Lee',
    email: 'paul@email.com',
    product: 'USB-C Hub',
    amount: '$65',
    status: 'Cancelled',
    statusClass: 'badge-cancelled',
    short: 'PL',
    avatarBg: '#fee2e2',
    avatarColor: '#991b1b',
  },
]

const activities = [
  {
    icon: 'bi bi-cart-plus',
    bg: '#ede9fe',
    color: '#7C3AED',
    text: 'New order <strong>#1005</strong> placed by Paul Lee',
    time: '2 min ago',
  },
  {
    icon: 'bi bi-check-circle',
    bg: '#d1fae5',
    color: '#10B981',
    text: 'Payment confirmed for <strong>#1001</strong>',
    time: '18 min ago',
  },
  {
    icon: 'bi bi-person-plus',
    bg: '#dbeafe',
    color: '#3B82F6',
    text: 'New customer <strong>Sara Ali</strong> registered',
    time: '45 min ago',
  },
  {
    icon: 'bi bi-truck',
    bg: '#fef3c7',
    color: '#F59E0B',
    text: 'Order <strong>#998</strong> shipped to customer',
    time: '1 hr ago',
  },
  {
    icon: 'bi bi-x-circle',
    bg: '#fee2e2',
    color: '#EF4444',
    text: 'Order <strong>#994</strong> was cancelled',
    time: '2 hr ago',
  },
  {
    icon: 'bi bi-star',
    bg: '#d1fae5',
    color: '#10B981',
    text: '<strong>David Miller</strong> left a 5-star review',
    time: '3 hr ago',
  },
]

onMounted(() => {
  revenueChart = new Chart(revenueChartRef.value, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [
        {
          label: 'Revenue',
          data: [
            12400, 15800, 13200, 17600, 14900, 24850, 19300, 21000, 18500, 22400, 20100, 26800,
          ],
          backgroundColor: (ctx) => (ctx.dataIndex === 5 ? '#7C3AED' : '#e0e7ff'),
          borderRadius: 7,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { font: { size: 11 }, color: '#9ca3af' },
        },
        y: {
          grid: { color: '#f3f4f6' },
          border: { display: false },
          ticks: {
            font: { size: 11 },
            color: '#9ca3af',
            callback: (v) => '$' + (v / 1000).toFixed(0) + 'k',
          },
        },
      },
    },
  })

  donutChart = new Chart(donutChartRef.value, {
    type: 'doughnut',
    data: {
      datasets: [
        {
          data: [58, 24, 13, 5],
          backgroundColor: ['#10B981', '#F59E0B', '#3B82F6', '#EF4444'],
          borderWidth: 0,
          hoverOffset: 4,
        },
      ],
    },
    options: {
      cutout: '72%',
      responsive: true,
      plugins: {
        legend: { display: false },
      },
    },
  })
})

onBeforeUnmount(() => {
  if (revenueChart) revenueChart.destroy()
  if (donutChart) donutChart.destroy()
})
</script>

<style scoped>
:global(body) {
  margin: 0;
  background: #f2f4f8;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

.dashboard-page {
  --navy: #1e1b4b;
  --purple: #7c3aed;
  --purple-soft: #ede9fe;
  --green: #10b981;
  --green-soft: #d1fae5;
  --blue: #3b82f6;
  --blue-soft: #dbeafe;
  --amber: #f59e0b;
  --amber-soft: #fef3c7;
  --red: #ef4444;
  --bg: #f2f4f8;
  --card: #ffffff;
  --text: #1a1d23;
  --muted: #6b7280;
  --border: #e5e7eb;

  min-height: 100vh;
  background: var(--bg);
}

/* Sidebar */
.sidebar {
  width: 64px;
  min-height: 100vh;
  background: var(--navy);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
}

.sidebar-logo {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: var(--purple);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
  margin-bottom: 28px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  align-items: center;
  flex: 1;
}

.nav-item {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.45);
  font-size: 18px;
  cursor: pointer;
  position: relative;
  text-decoration: none;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.nav-item.active {
  background: var(--purple);
  color: #fff;
}

.badge-dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--red);
  border: 1.5px solid var(--navy);
}

.sidebar-bottom {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sidebar-avatar img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
}

.sidebar-logout {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.07);
  border: none;
  color: rgba(255, 255, 255, 0.45);
}

/* Main */
.main {
  margin-left: 64px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Topbar */
.topbar {
  background: var(--card);
  border-radius: 14px;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid var(--border);
}

.topbar-left h4 {
  font-size: 17px;
  font-weight: 700;
  margin: 0;
}

.topbar-left small {
  font-size: 12px;
  color: var(--muted);
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.topbar-search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 7px 12px;
  width: 220px;
}

.topbar-search input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 13px;
  width: 100%;
}

.topbar-icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--muted);
  position: relative;
}

.dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
}

/* Stat cards */
.stat-card {
  background: var(--card);
  border-radius: 14px;
  padding: 18px 20px;
  border: 1px solid var(--border);
  border-left: 4px solid;
  position: relative;
  overflow: hidden;
  min-height: 125px;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.stat-card::after {
  content: '';
  position: absolute;
  top: -20px;
  right: -20px;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  opacity: 0.06;
}

.stat-card.purple {
  border-left-color: var(--purple);
}

.stat-card.green {
  border-left-color: var(--green);
}

.stat-card.blue {
  border-left-color: var(--blue);
}

.stat-card.amber {
  border-left-color: var(--amber);
}

.stat-card.purple::after {
  background: var(--purple);
}

.stat-card.green::after {
  background: var(--green);
}

.stat-card.blue::after {
  background: var(--blue);
}

.stat-card.amber::after {
  background: var(--amber);
}

.stat-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 6px;
}

.stat-value {
  font-size: 26px;
  font-weight: 700;
  color: var(--text);
  line-height: 1;
  margin-bottom: 8px;
}

.stat-change {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  font-weight: 600;
  padding: 3px 7px;
  border-radius: 20px;
}

.stat-change.up {
  background: var(--green-soft);
  color: #065f46;
}

.stat-change.down {
  background: #fee2e2;
  color: #991b1b;
}

.last-month {
  font-size: 11px;
  color: var(--muted);
  margin-left: 6px;
}

.stat-icon {
  position: absolute;
  top: 16px;
  right: 16px;
  font-size: 22px;
  opacity: 0.22;
}

.purple .stat-icon {
  color: var(--purple);
}

.green .stat-icon {
  color: var(--green);
}

.blue .stat-icon {
  color: var(--blue);
}

.amber .stat-icon {
  color: var(--amber);
}

/* Cards */
.chart-card,
.table-card {
  background: var(--card);
  border-radius: 14px;
  padding: 20px;
  border: 1px solid var(--border);
}

.card-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.card-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text);
}

.card-subtitle {
  font-size: 12px;
  color: var(--muted);
}

.filter-tabs {
  display: flex;
  gap: 4px;
  background: var(--bg);
  border-radius: 8px;
  padding: 3px;
}

.filter-tab {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--muted);
}

.filter-tab.active {
  background: var(--card);
  color: var(--text);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

/* Donut */
.donut-wrapper {
  display: flex;
  align-items: center;
  gap: 20px;
}

.donut-canvas {
  width: 130px;
  flex-shrink: 0;
}

.donut-legend {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.legend-label {
  font-size: 12px;
  color: var(--muted);
}

.legend-pct {
  margin-left: auto;
  font-weight: 700;
  font-size: 13px;
}

/* Table */
.view-link {
  font-size: 12px;
  color: var(--purple);
  text-decoration: none;
  font-weight: 600;
}

.orders-table {
  width: 100%;
  border-collapse: collapse;
}

.orders-table th {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--muted);
  padding: 0 12px 12px;
  border-bottom: 1px solid var(--border);
  text-align: left;
}

.orders-table td {
  padding: 12px;
  font-size: 13px;
  border-bottom: 1px solid var(--bg);
  vertical-align: middle;
}

.customer-cell {
  display: flex;
  align-items: center;
  gap: 9px;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
}

.order-id {
  font-weight: 600;
  color: var(--purple);
}

.customer-name {
  font-weight: 600;
}

.customer-email,
.muted-text {
  color: var(--muted);
  font-size: 11px;
}

.amount {
  font-weight: 700;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
}

.status-badge::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.badge-paid {
  background: var(--green-soft);
  color: #065f46;
}

.badge-pending {
  background: var(--amber-soft);
  color: #92400e;
}

.badge-processing {
  background: var(--blue-soft);
  color: #1e40af;
}

.badge-cancelled {
  background: #fee2e2;
  color: #991b1b;
}

/* Activity */
.live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 0 3px var(--green-soft);
}

.activity-item {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--bg);
}

.activity-icon {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.activity-text {
  font-size: 13px;
  line-height: 1.4;
}

.activity-time {
  font-size: 11px;
  color: var(--muted);
}

/* Responsive */
@media (max-width: 768px) {
  .sidebar {
    display: none;
  }

  .main {
    margin-left: 0;
    padding: 14px;
  }

  .topbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .topbar-right {
    width: 100%;
  }

  .topbar-search {
    flex: 1;
    width: 100%;
  }

  .donut-wrapper {
    flex-direction: column;
    align-items: flex-start;
  }

  .orders-table {
    min-width: 700px;
  }
}
</style>
