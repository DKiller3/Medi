<template>
  <div class="stock-page">
    <!-- PAGE HEADER -->

    <div class="page-header">
      <div>
        <h1>Medicine Stock</h1>

        <p>Manage pharmacy inventory and stock levels</p>
      </div>

      <button class="add-btn">+ Add Medicine</button>
    </div>

    <!-- STOCK CARDS -->

    <div class="stock-cards">
      <div class="card blue">
        <h3>Total Medicines</h3>

        <h2>540</h2>
      </div>

      <div class="card green">
        <h3>Available Stock</h3>

        <h2>1,240</h2>
      </div>

      <div class="card orange">
        <h3>Low Stock</h3>

        <h2>18</h2>
      </div>

      <div class="card red">
        <h3>Out of Stock</h3>

        <h2>5</h2>
      </div>
    </div>

    <!-- TABLE -->

    <div class="table-container">
      <div class="table-header">
        <h3>Stock List</h3>

        <input type="text" placeholder="Search medicine..." />
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Medicine</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>#001</td>
            <td>Paracetamol</td>
            <td>Tablet</td>
            <td>120</td>
            <td>₹50</td>
            <td>
              <span class="status available"> Available </span>
            </td>
          </tr>

          <tr>
            <td>#002</td>
            <td>Vitamin C</td>
            <td>Syrup</td>
            <td>25</td>
            <td>₹120</td>
            <td>
              <span class="status low"> Low Stock </span>
            </td>
          </tr>

          <tr>
            <td>#003</td>
            <td>Insulin</td>
            <td>Injection</td>
            <td>0</td>
            <td>₹450</td>
            <td>
              <span class="status out"> Out of Stock </span>
            </td>
          </tr>

          <tr>
            <td>#004</td>
            <td>Amoxicillin</td>
            <td>Capsule</td>
            <td>85</td>
            <td>₹180</td>
            <td>
              <span class="status available"> Available </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.stock-page {
  padding: 10px;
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
  font-weight: 700;

  color: #1e293b;
}

.page-header p {
  color: #64748b;

  margin-top: 5px;
}

.add-btn {
  padding: 12px 18px;

  border: none;

  border-radius: 10px;

  background: #2563eb;

  color: white;

  font-weight: 600;

  cursor: pointer;
}

/* CARDS */

.stock-cards {
  display: grid;

  grid-template-columns: repeat(4, 1fr);

  gap: 20px;

  margin-bottom: 30px;
}

.card {
  padding: 22px;

  border-radius: 16px;

  color: white;
}

.card h3 {
  font-size: 15px;

  margin-bottom: 10px;
}

.card h2 {
  font-size: 30px;

  font-weight: 700;
}

.blue {
  background: linear-gradient(135deg, #2563eb, #3b82f6);
}

.green {
  background: linear-gradient(135deg, #059669, #10b981);
}

.orange {
  background: linear-gradient(135deg, #d97706, #f59e0b);
}

.red {
  background: linear-gradient(135deg, #dc2626, #ef4444);
}

/* TABLE */

.table-container {
  background: white;

  border-radius: 18px;

  padding: 20px;

  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 20px;
}

.table-header input {
  padding: 10px 14px;

  border: 1px solid #cbd5e1;

  border-radius: 10px;

  outline: none;
}

/* TABLE */

table {
  width: 100%;

  border-collapse: collapse;
}

thead {
  background: #f8fafc;
}

th,
td {
  padding: 15px;

  text-align: left;
}

tbody tr {
  border-bottom: 1px solid #e2e8f0;
}

/* STATUS */

.status {
  padding: 6px 12px;

  border-radius: 20px;

  font-size: 13px;

  font-weight: 600;
}

.available {
  background: #dcfce7;

  color: #15803d;
}

.low {
  background: #fef3c7;

  color: #b45309;
}

.out {
  background: #fee2e2;

  color: #b91c1c;
}

/* RESPONSIVE */

@media (max-width: 992px) {
  .stock-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stock-cards {
    grid-template-columns: 1fr;
  }

  .table-header {
    flex-direction: column;

    align-items: flex-start;

    gap: 15px;
  }

  .page-header {
    flex-direction: column;

    align-items: flex-start;

    gap: 15px;
  }
}
</style>
