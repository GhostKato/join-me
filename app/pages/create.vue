<script setup lang="ts">
import { ArrowLeft, Sparkles, ShieldCheck } from "lucide-vue-next";

const router = useRouter();
const { fetchAds } = useAds();

const name = ref("");
const age = ref(25);
const city = ref("Одесса");
const category = ref(AD_CATEGORIES[0]);
const title = ref("");
const description = ref("");
const email = ref("");
const loading = ref(false);
const error = ref("");

const previewAd = computed(() => ({
  id: "preview",
  name: name.value.trim() || "Твоё имя",
  age: age.value || 25,
  city: city.value.trim() || "Город",
  category: category.value,
  title: title.value.trim() || "Заголовок объявления появится здесь",
  description:
    description.value.trim() || "Расскажи, кого ищешь и чем хочешь заняться...",
  createdAt: "Только что",
}));

const createAd = async () => {
  loading.value = true;
  error.value = "";

  try {
    const res = await $fetch<{ id: string }>("/api/ads", {
      method: "POST",
      body: {
        name: name.value,
        age: age.value,
        city: city.value,
        category: category.value,
        title: title.value,
        description: description.value,
        email: email.value,
      },
    });

    await fetchAds();
    router.push(`/ad/${res.id}`);
  } catch (e: any) {
    error.value =
      e?.data?.statusMessage ||
      "Не удалось опубликовать. Проверь данные и попробуй снова.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="space-y-6">
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900">
      <ArrowLeft class="w-4 h-4" />
      <span>Назад</span>
    </NuxtLink>

    <div>
      <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900">
        Разместить объявление
      </h1>
      <p class="text-sm text-slate-500 mt-1">
        Без регистрации. Отклики придут тебе на почту, а в письме будет ссылка
        для удаления.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
      <form
        @submit.prevent="createAd"
        class="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="sm:col-span-2">
            <label class="block text-xs font-semibold text-slate-700 mb-1.5"
              >Имя</label
            >
            <input
              v-model="name"
              type="text"
              required
              maxlength="30"
              placeholder="Саша"
              class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none" />
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1.5"
              >Возраст</label
            >
            <input
              v-model.number="age"
              type="number"
              required
              min="16"
              max="99"
              class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1.5"
              >Город</label
            >
            <input
              v-model="city"
              type="text"
              required
              maxlength="40"
              placeholder="Одесса"
              class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none" />
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1.5"
              >Категория</label
            >
            <select
              v-model="category"
              class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 focus:bg-white focus:border-indigo-500 outline-none">
              <option v-for="cat in AD_CATEGORIES" :key="cat" :value="cat">
                {{ cat }}
              </option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1.5"
            >Заголовок</label
          >
          <input
            v-model="title"
            type="text"
            required
            maxlength="90"
            placeholder="Погулять в центре или сходить в кино на выходных"
            class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none" />
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1.5"
            >Описание</label
          >
          <textarea
            v-model="description"
            rows="4"
            required
            maxlength="600"
            placeholder="Пару слов о себе и кого хочешь найти..."
            class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none resize-none" />
        </div>

        <div class="pt-2 border-t border-slate-100">
          <label class="block text-xs font-semibold text-slate-700 mb-1.5"
            >Твой Email (скрыт от всех)</label
          >
          <input
            v-model="email"
            type="email"
            required
            placeholder="you@example.com"
            class="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none" />
          <p class="flex items-center gap-1.5 text-xs text-slate-500 mt-1.5">
            <ShieldCheck class="w-4 h-4 text-emerald-600 shrink-0" />
            <span
              >Почта не видна на сайте — на неё придут отклики и ссылка для
              удаления.</span
            >
          </p>
        </div>

        <p v-if="error" class="text-xs text-rose-600">{{ error }}</p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 transition">
          {{ loading ? "Публикуем..." : "Опубликовать" }}
        </button>
      </form>

      <div class="lg:col-span-2 space-y-2.5 lg:sticky lg:top-24">
        <div
          class="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase">
          <Sparkles class="w-3.5 h-3.5 text-indigo-500" />
          <span>Предпросмотр</span>
        </div>
        <div class="pointer-events-none">
          <AdCard :ad="previewAd" />
        </div>
      </div>
    </div>
  </div>
</template>
