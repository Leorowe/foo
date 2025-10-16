<script setup lang="ts">
import { ref } from 'vue'
import type { Destination } from '@/types/destination'
import DestinationCard from './DestinationCard.vue'

const destinations = ref<Destination[]>([
  {
    id: 1,
    name: '马尔代夫',
    description: '享受阳光、沙滩和清澈的海水。',
    price: 1200,
    imageUrl:
      'https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?q=80&w=2072&auto=format&fit=crop',
  },
  {
    id: 2,
    name: '瑞士阿尔卑斯山',
    description: '徒步、滑雪和欣赏壮丽的山景。',
    price: 1500,
    imageUrl:
      'https://images.unsplash.com/photo-1534412442195-1a832331a127?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    name: '京都，日本',
    description: '探索古老的寺庙和美丽的花园。',
    price: 900,
    imageUrl:
      'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?q=80&w=2070&auto=format&fit=crop',
  },
])
</script>

<template>
  <div class="bg-gray-50 py-12">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl font-bold text-center text-gray-800 mb-8">热门目的地</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <DestinationCard
          v-for="destination in destinations"
          :key="destination.id"
          :destination="destination"
        />
      </div>
    </div>
  </div>
</template>
