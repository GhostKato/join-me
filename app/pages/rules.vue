<script setup lang="ts">
import { ArrowLeft, ShieldCheck, Users, AlertTriangle } from "lucide-vue-next";
</script>

<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <NuxtLink
      to="/"
      class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900">
      <ArrowLeft class="w-4 h-4" />
      <span>На главную</span>
    </NuxtLink>

    <div
      class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
      <div>
        <h1 class="text-2xl font-extrabold text-slate-900">
          Правила сервиса Join Me
        </h1>
        <p class="text-sm text-slate-500 mt-1">
          Простые принципы, чтобы поиск компании оставался безопасным и
          приятным.
        </p>
      </div>

      <div class="space-y-4 text-sm text-slate-700 leading-relaxed">
        <div class="flex gap-3.5">
          <div
            class="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
            <Users class="w-5 h-5" />
          </div>
          <div>
            <h2 class="font-bold text-slate-900">
              Только живое общение и досуг
            </h2>
            <p class="text-slate-600 mt-0.5">
              Платформа создана для поиска друзей, прогулок, совместных походов
              в кино, спорт и путешествий. Коммерческая реклама, спам и поиск
              работы запрещены.
            </p>
          </div>
        </div>

        <div class="flex gap-3.5">
          <div
            class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
            <ShieldCheck class="w-5 h-5" />
          </div>
          <div>
            <h2 class="font-bold text-slate-900">Приватность и безопасность</h2>
            <p class="text-slate-600 mt-0.5">
              Твой email скрыт от посетителей сайта. На первой встрече выбирай
              людные общественные места и не передавай незнакомцам личные
              документы или деньги.
            </p>
          </div>
        </div>

        <div class="flex gap-3.5">
          <div
            class="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle class="w-5 h-5" />
          </div>
          <div>
            <h2 class="font-bold text-slate-900">Возраст и уважение</h2>
            <p class="text-slate-600 mt-0.5">
              Размещать объявления могут пользователи от 16 лет. Оскорбления,
              токсичность и публикация чужих контактов приводят к удалению
              поста.
            </p>
          </div>
        </div>
      </div>

      <div
        class="pt-4 border-t border-slate-100 flex justify-between items-center">
        <span class="text-xs text-slate-400">Обновлено в 2026 году</span>
        <NuxtLink
          to="/create"
          class="text-sm font-semibold text-indigo-600 hover:underline">
          Разместить объявление →
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
