<template>
  <div class="custom-table-card">
    <div class="table-header">
      {{ title }}
    </div>

    <div class="table-responsive">
      <table class="table mb-0">
        <thead>
          <tr>
            <th v-for="column in columns" :key="column.key">
              {{ column.label }}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(row, index) in rows" :key="index">
            <td v-for="column in columns" :key="column.key">
              <slot :name="column.key" :row="row">
                {{ row[column.key] }}
              </slot>
            </td>
          </tr>

          <tr v-if="rows.length === 0">
            <td :colspan="columns.length" class="text-center py-4">No Data Available</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  columns: Array,
  rows: Array,
})
</script>

<style scoped>
.custom-table-card {
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid #ddd;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.table-header {
  background: #250454;
  color: white;
  padding: 14px 20px;
  font-size: 18px;
  font-weight: 700;
}

.table th {
  background: #f2f2f2;
  color: #000;
  font-size: 15px;
  font-weight: 700;
  padding: 12px;
  border: 1px solid #ddd;
}

.table td {
  color: #111;
  font-size: 15px;
  font-weight: 400;
  padding: 10px 12px;
  border: 1px solid #ddd;
  vertical-align: middle;
}

.table tbody tr:hover {
  background: #f8f9fa;
}
</style>
