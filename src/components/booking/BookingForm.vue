<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const phone = ref('')
const destination = ref('')
const departureDate = ref('')
const returnDate = ref('')
const adults = ref(1)
const children = ref(0)

const handleSubmit = () => {
  // Handle form submission
  console.log({
    name: name.value,
    email: email.value,
    phone: phone.value,
    destination: destination.value,
    departureDate: departureDate.value,
    returnDate: returnDate.value,
    adults: adults.value,
    children: children.value,
  })
  alert('预定成功!')
}
</script>

<template>
  <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-lg">
    <h2 class="text-2xl font-bold mb-6 text-center text-gray-800">预定您的旅程</h2>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="md:col-span-2">
          <label for="destination" class="block text-sm font-medium text-gray-700">目的地</label>
          <select
            id="destination"
            v-model="destination"
            class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          >
            <option value="" disabled>请选择一个目的地</option>
            <option value="maldives">马尔代夫</option>
            <option value="alps">瑞士阿尔卑斯山</option>
            <option value="kyoto">京都, 日本</option>
          </select>
        </div>
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700">姓名</label>
          <input
            type="text"
            id="name"
            v-model="name"
            required
            class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">邮箱</label>
          <input
            type="email"
            id="email"
            v-model="email"
            required
            class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>
        <div>
          <label for="departure-date" class="block text-sm font-medium text-gray-700"
            >出发日期</label
          >
          <input
            type="date"
            id="departure-date"
            v-model="departureDate"
            required
            class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>
        <div>
          <label for="return-date" class="block text-sm font-medium text-gray-700">返回日期</label>
          <input
            type="date"
            id="return-date"
            v-model="returnDate"
            required
            class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>
        <div>
          <label for="adults" class="block text-sm font-medium text-gray-700">成人</label>
          <input
            type="number"
            id="adults"
            v-model="adults"
            min="1"
            class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>
        <div>
          <label for="children" class="block text-sm font-medium text-gray-700">儿童</label>
          <input
            type="number"
            id="children"
            v-model="children"
            min="0"
            class="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
          />
        </div>
      </div>
      <div class="mt-8">
        <button
          type="submit"
          class="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-lg transition-colors"
        >
          确认预定
        </button>
      </div>
    </form>
  </div>
</template>
