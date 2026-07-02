import { createRouter, createWebHistory } from 'vue-router'

import MainLayout from '../components/layout/MainLayout.vue'
import AuthLayout from '../components/layout/AuthLayout.vue'

import LoginView from '../views/auth/LoginView.vue'

// ADMIN
import AdminDashboard from '../views/admin/Dashboard.vue'
import MedicinesView from '../views/admin/MedicinesView.vue'
import CustomersView from '../views/admin/Customers.vue'
import ReportsView from '../views/admin/ReportsView.vue'
import StockManagement from '../views/admin/StockManagement.vue'

// SALES
import SalesDashboard from '../views/sales/DashboardView.vue'
import BillingView from '../views/sales/BillingView.vue'
import SalesCustomers from '../views/sales/CustomersView.vue'
import SalesHistory from '../views/sales/SalesHistoryView.vue'
import Stock from '../views/sales/StockView.vue'
import MedicineLookup from '../views/sales/MedicineLookup.vue'
import ReturnProduct from '../views/sales/ReturnProduct.vue'
import AddBilling from '../views/sales/AddBilling.vue'

const routes = [
  {
    path: '/',
    redirect: '/login',
  },

  // LOGIN
  {
    path: '/login',
    component: AuthLayout,

    children: [
      {
        path: '',
        name: 'login',
        component: LoginView,
      },
    ],
  },

  // ADMIN ROUTES
  {
    path: '/admin',
    component: MainLayout,

    children: [
      {
        path: 'dashboard',
        name: 'admin-dashboard',
        component: AdminDashboard,
      },

      {
        path: 'medicines',
        name: 'medicines',
        component: MedicinesView,
      },

      {
        path: 'stock-management',
        name: 'stockmanagement',
        component: StockManagement,
      },

      {
        path: 'customers',
        name: 'admin-customers',
        component: CustomersView,
      },

      {
        path: 'reports',
        name: 'reports',
        component: ReportsView,
      },
    ],
  },

  // SALES ROUTES
  {
    path: '/sales',
    component: MainLayout,

    children: [
      {
        path: 'dashboard',
        name: 'sales-dashboard',
        component: SalesDashboard,
      },

      {
        path: 'billing',
        name: 'billing',
        component: BillingView,
      },

      {
        path: 'customers',
        name: 'sales-customers',
        component: SalesCustomers,
      },

      {
        path: 'history',
        name: 'history',
        component: SalesHistory,
      },
      {
        path: 'stock',
        name: 'sales-stock',
        component: Stock,
      },
      {
        path: 'medicine-lookup',
        name: 'medicine-lookup',
        component: MedicineLookup,
      },
      {
        path: 'return-product',
        name: 'return-product',
        component: ReturnProduct,
      },
      {
        path: 'add-billing',
        name: 'add-billing',
        component: AddBilling,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
