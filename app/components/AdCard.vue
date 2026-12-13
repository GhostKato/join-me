<script setup lang="ts">
import { Heart, MapPin, Clock, Eye } from "lucide-vue-next";

defineProps<{
  ad: AdItem;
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
            class="w-11 h-11 rounded-full flex items-center justify-center font-bold text-base shrink-0"
            :class="
              ad.gender === 'female'
                ? 'bg-rose-100 text-rose-700'
                : 'bg-indigo-100 text-indigo-700'
            ">
            {{ ad.name[0]?.toUpperCase() }}
          </div>
          <div>
            <div
              class="font-semibold text-slate-900 flex items-center gap-1.5 flex-wrap">
              <span>{{ ad.name }},</span>
              <span class="text-slate-500 font-normal">{{ ad.age }}</span>
              <span
                v-if="GENDER_LABELS[ad.gender]"
                class="text-[11px] font-medium px-2 py-0.5 rounded-full"
                :class="
                  ad.gender === 'female'
                    ? 'bg-rose-50 text-rose-600'
                    : 'bg-sky-50 text-sky-700'
                ">
                {{ GENDER_LABELS[ad.gender] }}
              </span>
            </div>
            <div class="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
              <MapPin class="w-3.5 h-3.5" />
              <span>{{ ad.city }}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          class="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition"
          @click="toggleFavorite(ad.id)">
          <Heart
            class="w-4 h-4"
            :class="isFavorite(ad.id) ? 'fill-rose-500 text-rose-500' : ''" />
        </button>
      </div>

      <div>
        <div class="flex items-center gap-1.5 flex-wrap mb-2">
          <span
            class="inline-block px-2.5 py-0.5 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700">
            {{ ad.category }}
          </span>
          <span
            v-if="LOOKING_FOR_LABELS[ad.lookingFor]"
            class="inline-block px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-600">
            {{ LOOKING_FOR_LABELS[ad.lookingFor] }}
          </span>
        </div>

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
      <div class="flex items-center gap-3">
        <span class="flex items-center gap-1">
          <Clock class="w-3.5 h-3.5" />
          {{ ad.createdAt }}
        </span>
        <span class="flex items-center gap-1" title="Просмотры">
          <Eye class="w-3.5 h-3.5" />
          {{ ad.views || 0 }}
        </span>
      </div>
      <NuxtLink
        :to="`/ad/${ad.id}`"
        class="font-semibold text-indigo-600 hover:underline">
        Откликнуться →
      </NuxtLink>
    </div>
  </article>
</template>
