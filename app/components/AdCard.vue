<script setup lang="ts">
import { Heart, MapPin, Clock } from "lucide-vue-next";

defineProps<{
  ad: any;
}>();

const { isFavorite, toggleFavorite } = useFavorites();
</script>

<template>
  <article
    class="bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-300 transition flex flex-col justify-between gap-4">
    <div class="space-y-3">
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-3">
          <div
            class="w-11 h-11 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-base shrink-0">
            {{ ad.name[0]?.toUpperCase() }}
          </div>
          <div>
            <div class="font-semibold text-slate-900">
              {{ ad.name }},
              <span class="text-slate-500 font-normal">{{ ad.age }}</span>
            </div>
            <div class="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
              <MapPin class="w-3.5 h-3.5" />
              <span>{{ ad.city }}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          @click="toggleFavorite(ad.id)"
          class="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition">
          <Heart
            class="w-4 h-4"
            :class="isFavorite(ad.id) ? 'fill-rose-500 text-rose-500' : ''" />
        </button>
      </div>

      <div>
        <span
          class="inline-block px-2.5 py-0.5 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700 mb-2">
          {{ ad.category }}
        </span>
        <NuxtLink :to="`/ad/${ad.id}`" class="block">
          <h2
            class="font-bold text-slate-900 text-lg hover:text-indigo-600 transition">
            {{ ad.title }}
          </h2>
        </NuxtLink>
        <p class="text-sm text-slate-600 mt-1.5 line-clamp-3">
          {{ ad.description }}
        </p>
      </div>
    </div>

    <div
      class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
      <span class="flex items-center gap-1">
        <Clock class="w-3.5 h-3.5" />
        {{ ad.createdAt }}
      </span>
      <NuxtLink
        :to="`/ad/${ad.id}`"
        class="font-semibold text-indigo-600 hover:underline">
        Откликнуться →
      </NuxtLink>
    </div>
  </article>
</template>
