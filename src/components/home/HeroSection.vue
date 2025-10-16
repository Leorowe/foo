<template>
  <div class="relative h-[500px]">
    <img
      src="https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1931&auto=format&fit=crop"
      class="absolute inset-0 w-full h-full object-cover"
      alt="Hero background"
    />
    <div class="absolute inset-0 bg-black opacity-40"></div>
    <div
      class="relative container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white"
    >
      <h1 class="text-4xl md:text-6xl font-bold">探索世界的奇迹</h1>
      <p class="mt-4 text-lg md:text-xl">发现你下一个伟大的冒险</p>
      <button
        class="mt-8 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-lg transition-colors"
      >
        开始探索
      </button>
    </div>
  </div>
</template>
