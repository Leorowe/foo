<script setup lang="ts">
import type { Destination } from '@/types/destination'

defineProps<{
  destination: Destination
}>()
</script>

<template>
  <div
    class="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
  >
    <img :src="destination.imageUrl" :alt="destination.name" class="w-full h-48 object-cover" />
    <div class="p-4">
      <h3 class="text-lg font-bold text-gray-800">{{ destination.name }}</h3>
      <p class="text-gray-600 mt-2">{{ destination.description }}</p>
      <div class="mt-4 flex justify-between items-center">
        <span class="text-xl font-bold text-primary">${{ destination.price }}</span>
        <button class="bg-secondary hover:bg-secondary-dark text-white font-bold py-2 px-4 rounded">
          查看详情
        </button>
      </div>
    </div>
  </div>
</template>
