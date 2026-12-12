<script setup lang="ts">
import { Search, MapPin, X } from "lucide-vue-next";

const props = defineProps<{
  search: string;
  city: string;
  category: string;
  cities: string[];
}>();

const emit = defineEmits([
  "update:search",
  "update:city",
  "update:category",
  "reset",
]);

const categories = ["Все", ...AD_CATEGORIES];

const hasFilters = computed(() => {
  return props.search !== "" || props.city !== "" || props.category !== "Все";
});
</script>

<template>
  <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div class="relative sm:col-span-2">
        <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        <input
          :value="search"
          @input="
            emit('update:search', ($event.target as HTMLInputElement).value)
          "
          type="text"
          placeholder="Поиск по интересам..."
          class="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none" />
      </div>

      <div class="relative">
        <MapPin class="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        <select
          :value="city"
          @change="
            emit('update:city', ($event.target as HTMLSelectElement).value)
          "
          class="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 focus:bg-white focus:border-indigo-500 outline-none">
          <option value="">Все города</option>
          <option v-for="c in cities" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>
    </div>

    <div class="flex items-center justify-between gap-2 flex-wrap">
      <div class="flex items-center gap-1.5 flex-wrap">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          @click="emit('update:category', cat)"
          class="px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="
            category === cat
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          ">
          {{ cat }}
        </button>
      </div>

      <button
        v-if="hasFilters"
        type="button"
        @click="emit('reset')"
        class="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600">
        <X class="w-3.5 h-3.5" />
        Сбросить
      </button>
    </div>
  </div>
</template>
