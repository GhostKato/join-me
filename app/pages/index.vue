<script setup lang="ts">
const route = useRoute();
const { ads } = useMockAds();
const { favoriteIds } = useFavorites();

const search = ref("");
const city = ref("");
const category = ref("Все");

const isFavoritesPage = computed(() => route.query.favorites === "1");

const cities = computed(() => {
  const list = ads.value.map((item) => item.city);
  return [...new Set(list)].sort();
});

const filteredAds = computed(() => {
  return ads.value.filter((ad) => {
    if (isFavoritesPage.value && !favoriteIds.value.includes(ad.id))
      return false;
    if (city.value && ad.city !== city.value) return false;
    if (category.value !== "Все" && ad.category !== category.value)
      return false;

    if (search.value.trim()) {
      const q = search.value.toLowerCase();
      const inTitle = ad.title.toLowerCase().includes(q);
      const inDesc = ad.description.toLowerCase().includes(q);
      if (!inTitle && !inDesc) return false;
    }

    return true;
  });
});

const resetFilters = () => {
  search.value = "";
  city.value = "";
  category.value = "Все";
};
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">
        {{ isFavoritesPage ? "Избранное" : "Найди компанию рядом" }}
      </h1>
      <p class="text-sm text-slate-500 mt-1">
        {{
          isFavoritesPage
            ? "Объявления, которые ты сохранил"
            : "Без регистраций и анкет — просто выбери человека и напиши ему"
        }}
      </p>
    </div>

    <FilterBar
      v-model:search="search"
      v-model:city="city"
      v-model:category="category"
      :cities="cities"
      @reset="resetFilters" />

    <div
      v-if="filteredAds.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <AdCard v-for="ad in filteredAds" :key="ad.id" :ad="ad" />
    </div>

    <div
      v-else
      class="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
      <p class="font-semibold text-slate-800">Ничего не нашлось</p>
      <p class="text-sm text-slate-500">
        Попробуй поменять фильтры или добавь своё объявление.
      </p>
    </div>
  </div>
</template>
