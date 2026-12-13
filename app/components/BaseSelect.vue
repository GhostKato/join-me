<script setup lang="ts">
import { ChevronDown, Check } from "lucide-vue-next";
import { onClickOutside } from "@vueuse/core";

export interface SelectOption {
  value: string;
  label: string;
}

const props = defineProps<{
  modelValue: string;
  options: SelectOption[];
  placeholder?: string;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
}>();

const isOpen = ref(false);
const containerRef = ref<HTMLElement | null>(null);

onClickOutside(containerRef, () => {
  isOpen.value = false;
});

const selectedLabel = computed(() => {
  const found = props.options.find((opt) => opt.value === props.modelValue);
  return found ? found.label : props.placeholder || "Выбери...";
});

const selectOption = (value: string) => {
  emit("update:modelValue", value);
  isOpen.value = false;
};
</script>

<template>
  <div ref="containerRef" class="relative w-full">
    <button
      type="button"
      class="w-full py-2 pr-9 rounded-xl bg-slate-50 border text-sm text-left flex items-center justify-between transition outline-none"
      :class="[
        $slots.icon ? 'pl-10' : 'pl-3.5',
        isOpen
          ? 'bg-white border-indigo-500 ring-2 ring-indigo-500/15'
          : 'border-slate-200 hover:border-slate-300 focus:bg-white focus:border-indigo-500',
      ]"
      @click="isOpen = !isOpen">
      <span
        v-if="$slots.icon"
        class="absolute left-3.5 top-2.5 text-slate-400 pointer-events-none">
        <slot name="icon" />
      </span>

      <span class="truncate text-slate-700">{{ selectedLabel }}</span>

      <ChevronDown
        class="w-4 h-4 text-slate-400 absolute right-3 top-2.5 transition-transform duration-200 pointer-events-none"
        :class="{ 'rotate-180 text-indigo-600': isOpen }" />
    </button>

    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 -translate-y-1 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-1 scale-95">
      <div
        v-if="isOpen"
        class="absolute z-40 mt-1.5 w-full bg-white rounded-xl border border-slate-200 shadow-lg shadow-slate-200/60 py-1.5 max-h-60 overflow-auto">
        <button
          v-for="opt in options"
          :key="opt.value"
          type="button"
          class="w-full px-3.5 py-2 text-sm text-left flex items-center justify-between gap-2 transition"
          :class="
            opt.value === modelValue
              ? 'bg-indigo-50 text-indigo-700 font-semibold'
              : 'text-slate-700 hover:bg-slate-50'
          "
          @click="selectOption(opt.value)">
          <span class="truncate">{{ opt.label }}</span>
          <Check
            v-if="opt.value === modelValue"
            class="w-4 h-4 text-indigo-600 shrink-0" />
        </button>
      </div>
    </Transition>
  </div>
</template>
