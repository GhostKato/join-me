<script setup lang="ts">
import { Heart, Plus } from "lucide-vue-next";

const route = useRoute();
const { favoriteIds } = useFavorites();

const isFavorites = computed(
  () => route.path === "/" && route.query.favorites === "1",
);
const isAll = computed(() => route.path === "/" && !route.query.favorites);
</script>

<template>
  <header
    class="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
    <div
      class="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <NuxtLink to="/" class="flex items-center gap-2.5 group">
        <div class="flex items-center">
          <span class="w-5 h-5 rounded-full bg-indigo-600/90" />
          <span class="w-5 h-5 rounded-full bg-rose-500/90 -ml-2" />
        </div>
        <span class="text-xl font-extrabold text-slate-900">
          Join<span class="text-indigo-600">Me</span>
        </span>
      </NuxtLink>

      <div class="flex items-center gap-1.5 sm:gap-2">
        <NuxtLink
          to="/"
          class="px-3 py-2 rounded-xl text-sm font-medium transition"
          :class="
            isAll
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-slate-600 hover:bg-slate-100'
          ">
          Все<span class="hidden sm:inline"> объявления</span>
        </NuxtLink>

        <NuxtLink
          to="/?favorites=1"
          class="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition"
          :class="
            isFavorites
              ? 'bg-rose-50 text-rose-600'
              : 'text-slate-600 hover:bg-slate-100'
          ">
          <Heart
            class="w-4 h-4"
            :class="
              favoriteIds.length > 0 ? 'fill-rose-500 text-rose-500' : ''
            " />
          <span class="hidden sm:inline">Избранное</span>
          <span
            v-if="favoriteIds.length > 0"
            class="px-1.5 py-0.5 text-xs font-bold rounded-full bg-rose-100 text-rose-600">
            {{ favoriteIds.length }}
          </span>
        </NuxtLink>

        <NuxtLink
          to="/create"
          class="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition ml-1">
          <Plus class="w-4 h-4" />
          <span>Разместить</span>
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
