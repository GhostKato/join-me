<script setup lang="ts">
import { Search, MapPin, Users, X } from "lucide-vue-next";

const props = defineProps<{
  search: string;
  city: string;
  gender: string;
  category: string;
  cities: string[];
}>();

const emit = defineEmits([
  "update:search",
  "update:city",
  "update:gender",
  "update:category",
  "reset",
]);

const categories = ["Все", ...AD_CATEGORIES];

const cityOptions = computed(() => [
  { value: "", label: "Все города" },
  ...props.cities.map((c) => ({ value: c, label: c })),
]);

const genderOptions = [
  { value: "", label: "Кто ищет: все" },
  { value: "male", label: "Парни" },
  { value: "female", label: "Девушки" },
];

const hasFilters = computed(() => {
  return (
    props.search !== "" ||
    props.city !== "" ||
    props.gender !== "" ||
    props.category !== "Все"
  );
});
</script>

<template>
  <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
    <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
      <div class="relative sm:col-span-2">
        <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
        <input
          :value="search"
          type="text"
          placeholder="Поиск по интересам..."
          class="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none"
          @input="
            emit('update:search', ($event.target as HTMLInputElement).value)
          " >
      </div>

      <BaseSelect
        :model-value="city"
        :options="cityOptions"
        @update:model-value="emit('update:city', $event)">
        <template #icon>
          <MapPin class="w-4 h-4" />
        </template>
      </BaseSelect>

      <BaseSelect
        :model-value="gender"
        :options="genderOptions"
        @update:model-value="emit('update:gender', $event)">
        <template #icon>
          <Users class="w-4 h-4" />
        </template>
      </BaseSelect>
    </div>

    <div class="flex items-center justify-between gap-2 flex-wrap">
      <div class="flex items-center gap-1.5 flex-wrap">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="
            category === cat
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          "
          @click="emit('update:category', cat)">
          {{ cat }}
        </button>
      </div>

      <button
        v-if="hasFilters"
        type="button"
        class="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600"
        @click="emit('reset')">
        <X class="w-3.5 h-3.5" />
        Сбросить
      </button>
    </div>
  </div>
</template>
