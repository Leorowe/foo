<script setup lang="ts">
import SiteNavbar from '@/components/common/Navbar.vue'
import SiteFooter from '@/components/common/Footer.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <SiteNavbar />
    <main class="flex-grow">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped></style>
