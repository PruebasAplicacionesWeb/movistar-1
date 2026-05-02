<script setup>
/**
 * @summary Footer content component with copyright and developer information.
 * @author u20241c998 - Jennifer Riveros Vera
 */
</script>

<template>
  <footer class="footer-content" aria-label="Application footer">
    <p>{{ $t('footer.copyright') }}</p>
    <p>{{ $t('footer.developedBy') }} u20241c998 - Jennifer Riveros Vera</p>
  </footer>
</template>

<style scoped>
.footer-content {
  padding: 1.5rem;
  text-align: center;
  border-top: 1px solid #e5e7eb;
  color: #d1d5db;
}

.footer-content p {
  margin: 0.25rem 0;
  font-size: 0.95rem;
}
</style>