<script setup lang="ts">
import { Trash2, CheckCircle2, AlertCircle } from "lucide-vue-next";

const route = useRoute();
const { fetchAds } = useAds();

const loading = ref(false);
const deleted = ref(false);
const error = ref("");

const confirmDelete = async () => {
  loading.value = true;
  error.value = "";

  try {
    await $fetch("/api/delete", {
      method: "POST",
      body: {
        id: route.query.id,
        token: route.query.token,
      },
    });
    deleted.value = true;
    await fetchAds();
  } catch (e: unknown) {
    const err = e as { data?: { statusMessage?: string } };
    error.value =
      err?.data?.statusMessage || "Ссылка устарела или объявление уже удалено";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div
    class="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-4">
    <div v-if="deleted" class="space-y-3">
      <div
        class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
        <CheckCircle2 class="w-6 h-6" />
      </div>
      <h1 class="text-xl font-bold text-slate-900">Объявление удалено</h1>
      <p class="text-sm text-slate-500">Оно больше не показывается на сайте.</p>
      <NuxtLink
        to="/"
        class="inline-block text-sm font-semibold text-indigo-600 hover:underline pt-2">
        На главную
      </NuxtLink>
    </div>

    <div v-else-if="error" class="space-y-3">
      <div
        class="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
        <AlertCircle class="w-6 h-6" />
      </div>
      <h1 class="text-xl font-bold text-slate-900">Не получилось удалить</h1>
      <p class="text-sm text-slate-500">{{ error }}</p>
      <NuxtLink
        to="/"
        class="inline-block text-sm font-semibold text-indigo-600 hover:underline pt-2">
        На главную
      </NuxtLink>
    </div>

    <div v-else class="space-y-4">
      <div
        class="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
        <Trash2 class="w-6 h-6" />
      </div>
      <h1 class="text-xl font-bold text-slate-900">Удалить объявление?</h1>
      <p class="text-sm text-slate-500">
        После удаления объявление исчезнет из ленты, и люди больше не смогут на
        него откликнуться.
      </p>
      <div class="flex items-center justify-center gap-3 pt-2">
        <NuxtLink
          to="/"
          class="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition">
          Отмена
        </NuxtLink>
        <button
          type="button"
          :disabled="loading"
          class="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-60 transition"
          @click="confirmDelete">
          {{ loading ? "Удаляем..." : "Да, удалить" }}
        </button>
      </div>
    </div>
  </div>
</template>
