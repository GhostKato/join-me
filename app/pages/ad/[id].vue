<script setup lang="ts">
import {
  ArrowLeft,
  Heart,
  MapPin,
  Clock,
  Share2,
  Check,
  Eye,
} from "lucide-vue-next";

const route = useRoute();
const { ads, loading, fetchAds } = useAds();
const { isFavorite, toggleFavorite } = useFavorites();

const ad = computed(() =>
  ads.value.find((item) => item.id === route.params.id),
);

onMounted(async () => {
  if (!ads.value.length) await fetchAds();
  const id = String(route.params.id || "");
  if (id) {
    $fetch("/api/views", { method: "POST", body: { id } }).catch(() => {});
    if (ad.value) ad.value.views = (ad.value.views || 0) + 1;
  }
});

const copied = ref(false);
const copyLink = async () => {
  await navigator.clipboard.writeText(window.location.href);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
};
</script>

<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900">
      <ArrowLeft class="w-4 h-4" />
      <span>Назад</span>
    </NuxtLink>

    <div v-if="loading" class="text-center py-12 text-sm text-slate-500">
      Загружаем объявление...
    </div>

    <div v-else-if="ad" class="space-y-6">
      <article
        class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5">
        <div class="flex items-start justify-between gap-4">
          <div class="flex items-center gap-3.5">
            <div
              class="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shrink-0"
              :class="
                ad.gender === 'female'
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-indigo-100 text-indigo-700'
              ">
              {{ ad.name[0]?.toUpperCase() }}
            </div>
            <div>
              <div
                class="text-lg font-bold text-slate-900 flex items-center gap-2 flex-wrap">
                <span>{{ ad.name }},</span>
                <span class="text-slate-500 font-normal">{{ ad.age }}</span>
                <span
                  v-if="GENDER_LABELS[ad.gender]"
                  class="text-xs font-medium px-2.5 py-0.5 rounded-full"
                  :class="
                    ad.gender === 'female'
                      ? 'bg-rose-50 text-rose-600'
                      : 'bg-sky-50 text-sky-700'
                  ">
                  {{ GENDER_LABELS[ad.gender] }}
                </span>
              </div>
              <div
                class="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
                <span class="flex items-center gap-1">
                  <MapPin class="w-3.5 h-3.5" />
                  {{ ad.city }}
                </span>
                <span class="flex items-center gap-1">
                  <Clock class="w-3.5 h-3.5" />
                  {{ ad.createdAt }}
                </span>
                <span class="flex items-center gap-1">
                  <Eye class="w-3.5 h-3.5" />
                  {{ ad.views || 0 }}
                </span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-1.5">
            <button
              type="button"
              class="p-2.5 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
              title="Скопировать ссылку"
              @click="copyLink">
              <Check v-if="copied" class="w-4 h-4 text-emerald-600" />
              <Share2 v-else class="w-4 h-4" />
            </button>

            <button
              type="button"
              class="p-2.5 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition"
              title="В избранное"
              @click="toggleFavorite(ad.id)">
              <Heart
                class="w-4 h-4"
                :class="
                  isFavorite(ad.id) ? 'fill-rose-500 text-rose-500' : ''
                " />
            </button>
          </div>
        </div>

        <div class="space-y-3">
          <div class="flex items-center gap-2 flex-wrap">
            <span
              class="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700">
              {{ ad.category }}
            </span>
            <span
              v-if="LOOKING_FOR_LABELS[ad.lookingFor]"
              class="inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600">
              {{ LOOKING_FOR_LABELS[ad.lookingFor] }}
            </span>
          </div>

          <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900">
            {{ ad.title }}
          </h1>
          <p
            class="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
            {{ ad.description }}
          </p>
        </div>
      </article>

      <ReplyBox :ad-id="ad.id" :author-name="ad.name" />
    </div>

    <div
      v-else
      class="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
      <p class="text-lg font-bold text-slate-900">Объявление не найдено</p>
      <p class="text-sm text-slate-500">
        Возможно, автор уже удалил его по своей ссылке.
      </p>
      <NuxtLink
        to="/"
        class="inline-block text-sm font-semibold text-indigo-600 hover:underline pt-2">
        На главную
      </NuxtLink>
    </div>
  </div>
</template>
