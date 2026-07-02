<template>
  <footer class="footer">© 2026 Pharmacy Billing Software</footer>
</template>

<style scoped>
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 30px;
  background: #1976d2;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  z-index: 1000;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.15);
}

@media (max-width: 768px) {
  .footer {
    font-size: 12px;
    padding: 0 10px;
    text-align: center;
  }
}
</style>
