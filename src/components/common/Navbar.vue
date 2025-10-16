<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <nav class="bg-white shadow-md">
    <div class="container mx-auto px-6 py-3 flex justify-between items-center">
      <RouterLink to="/" class="text-2xl font-bold text-primary">TravelSite</RouterLink>
      <div class="hidden md:flex items-center space-x-6">
        <RouterLink to="/" class="text-gray-600 hover:text-primary-dark">主页</RouterLink>
        <RouterLink to="/about" class="text-gray-600 hover:text-primary-dark">关于</RouterLink>
        <RouterLink to="/booking" class="text-gray-600 hover:text-primary-dark">预定</RouterLink>
      </div>
      <div class="md:hidden">
        <button class="text-gray-600 hover:text-primary-dark focus:outline-none">
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16m-7 6h7"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>
