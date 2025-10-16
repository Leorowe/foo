<script setup lang="ts">
// About page for the travel application
</script>

<template>
  <div class="bg-gradient-to-b from-blue-50 to-white py-16">
    <div class="container mx-auto px-6 max-w-4xl">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">关于我们</h1>
        <p class="text-xl text-gray-600">探索世界，创造美好回忆</p>
      </div>

      <!-- Mission Section -->
      <div class="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 class="text-3xl font-bold text-primary mb-4">我们的使命</h2>
        <p class="text-gray-700 leading-relaxed mb-4">
          TravelSite 致力于为每一位旅行爱好者提供最优质的旅游体验。我们相信，旅行不仅仅是目的地的到达，更是一段探索自我、发现世界的美好旅程。
        </p>
        <p class="text-gray-700 leading-relaxed">
          通过我们精心挑选的旅游线路和专业的服务团队，我们帮助您实现梦想中的旅行，留下终生难忘的回忆。
        </p>
      </div>

      <!-- Why Choose Us Section -->
      <div class="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 class="text-3xl font-bold text-primary mb-6">为什么选择我们</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="flex items-start">
            <div class="flex-shrink-0 bg-secondary text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-800 mb-2">精选线路</h3>
              <p class="text-gray-600">每条线路都经过精心设计，确保您获得最佳旅行体验</p>
            </div>
          </div>

          <div class="flex items-start">
            <div class="flex-shrink-0 bg-secondary text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-800 mb-2">专业导游</h3>
              <p class="text-gray-600">经验丰富的导游团队，为您提供专业的讲解和贴心的服务</p>
            </div>
          </div>

          <div class="flex items-start">
            <div class="flex-shrink-0 bg-secondary text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-800 mb-2">价格透明</h3>
              <p class="text-gray-600">明码标价，无隐藏费用，让您放心出行</p>
            </div>
          </div>

          <div class="flex items-start">
            <div class="flex-shrink-0 bg-secondary text-white rounded-full w-12 h-12 flex items-center justify-center mr-4">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-800 mb-2">安全保障</h3>
              <p class="text-gray-600">全程保险覆盖，24小时客服支持，保障您的安全</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Section -->
      <div class="bg-primary text-white rounded-lg shadow-lg p-8 text-center">
        <h2 class="text-3xl font-bold mb-4">联系我们</h2>
        <p class="text-lg mb-6">有任何问题或建议？我们随时为您服务</p>
        <div class="flex flex-col md:flex-row justify-center gap-6 text-lg">
          <div>
            <span class="font-semibold">邮箱：</span>
            <a href="mailto:info@travelsite.com" class="underline hover:text-secondary">info@travelsite.com</a>
          </div>
          <div>
            <span class="font-semibold">电话：</span>
            <a href="tel:+861234567890" class="underline hover:text-secondary">+86 123-4567-890</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Additional custom styles if needed */
</style>
