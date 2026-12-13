<template>
  <footer class="bg-white border-t border-slate-200 mt-12">
    <div
      class="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
      <div class="flex items-center gap-3">
        <Logo />
        <span class="hidden sm:inline text-slate-300">|</span>
        <span class="hidden sm:inline">Поиск компании в твоём городе</span>
      </div>

      <div class="flex items-center gap-5">
        <NuxtLink to="/rules" class="hover:text-indigo-600 transition">
          Правила сервиса
        </NuxtLink>
        <NuxtLink to="/create" class="hover:text-indigo-600 transition">
          Разместить объявление
        </NuxtLink>
        <span>© {{ new Date().getFullYear() }} JoinMe</span>
      </div>
    </div>
  </footer>
</template>
