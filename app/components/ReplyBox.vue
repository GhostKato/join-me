<script setup lang="ts">
import { Send, CheckCircle2, Mail } from "lucide-vue-next";

const props = defineProps<{
  adId: string;
  authorName: string;
}>();

const email = ref("");
const text = ref("");
const loading = ref(false);
const sent = ref(false);
const error = ref("");

const sendReply = async () => {
  error.value = "";

  if (!email.value.includes("@")) {
    error.value = "Введи нормальный email для ответа";
    return;
  }
  if (text.value.trim().length < 5) {
    error.value = "Напиши хотя бы пару слов";
    return;
  }

  loading.value = true;
  try {
    await $fetch("/api/reply", {
      method: "POST",
      body: {
        adId: props.adId,
        email: email.value,
        text: text.value,
      },
    });
    sent.value = true;
  } catch (e: any) {
    error.value =
      e?.data?.statusMessage || "Не удалось отправить письмо. Попробуй позже.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
    <div v-if="sent" class="py-6 text-center space-y-3">
      <div
        class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
        <CheckCircle2 class="w-6 h-6" />
      </div>
      <h3 class="text-lg font-bold text-slate-900">Письмо отправлено!</h3>
      <p class="text-sm text-slate-600 max-w-md mx-auto">
        Сообщение ушло для <b>{{ authorName }}</b
        >. Ответ придёт на твою почту <b>{{ email }}</b
        >.
      </p>
      <button
        type="button"
        @click="
          sent = false;
          text = '';
        "
        class="text-xs font-semibold text-indigo-600 hover:underline">
        Написать ещё
      </button>
    </div>

    <form v-else @submit.prevent="sendReply" class="space-y-4">
      <div>
        <h3 class="text-lg font-bold text-slate-900">
          Написать {{ authorName }}
        </h3>
        <p class="text-xs text-slate-500 mt-0.5">
          Почта автора скрыта. Письмо придёт ему на email, а ответить он сможет
          напрямую тебе.
        </p>
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1.5"
          >Твой Email</label
        >
        <div class="relative">
          <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            v-model="email"
            type="email"
            required
            placeholder="you@example.com"
            class="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none" />
        </div>
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1.5"
          >Сообщение</label
        >
        <textarea
          v-model="text"
          rows="4"
          required
          placeholder="Привет! Тоже хочу погулять, давай на выходных..."
          class="w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-indigo-500 outline-none resize-none" />
      </div>

      <p v-if="error" class="text-xs text-rose-600">{{ error }}</p>

      <button
        type="submit"
        :disabled="loading"
        class="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 transition">
        <Send class="w-4 h-4" />
        <span>{{ loading ? "Отправляем..." : "Отправить" }}</span>
      </button>
    </form>
  </div>
</template>
