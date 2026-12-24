<script setup lang="ts">
const START_YEAR = 2026;
const currentYear = new Date().getFullYear();
const yearLabel =
  currentYear > START_YEAR ? `${START_YEAR}–${currentYear}` : `${START_YEAR}`;
</script>

<template>
  <footer class="bg-white border-t border-slate-200 mt-12">
    <div
      class="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-center justify-between gap-y-4 gap-x-6 text-xs text-slate-500">
      <div class="flex items-center gap-3 shrink-0">
        <Logo />
        <span class="hidden md:inline text-slate-300">|</span>
        <span class="hidden md:inline">Поиск компании в твоём городе</span>
      </div>

      <div class="flex items-center gap-5 shrink-0">
        <NuxtLink to="/rules" class="hover:text-indigo-600 transition">
          Правила сервиса
        </NuxtLink>
        <NuxtLink to="/create" class="hover:text-indigo-600 transition">
          Разместить объявление
        </NuxtLink>
      </div>

      <div class="w-full lg:w-auto flex justify-center shrink-0">
        <a
          href="https://www.linkedin.com/in/maksym-osadchenko"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl border border-transparent hover:border-indigo-600 active:scale-[0.98] transition-all duration-200 whitespace-nowrap">
          <img
            src="/img/logo_dev_2d_transp_light.png"
            alt="GhostKato"
            class="w-[26px] h-[26px] object-contain drop-shadow-[0_1px_2px_rgba(15,23,42,0.55)] group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.85)] transition-all duration-200" >
          <span
            class="text-sm text-slate-500 group-hover:text-slate-800 transition-colors">
            Developed by
            <strong class="font-semibold text-slate-800">GhostKato</strong>
            &copy; {{ yearLabel }}
          </span>
        </a>
      </div>
    </div>
  </footer>
</template>
