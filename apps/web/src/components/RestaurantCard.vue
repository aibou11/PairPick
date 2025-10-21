<template>
  <article class="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
    <div class="flex items-start gap-4">
      <router-link
        :to="`/r/${restaurant.id}`"
        class="flex flex-1 items-start gap-4 text-slate-900 no-underline"
      >
        <div class="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
          <img
            v-if="restaurant.image_url"
            :src="restaurant.image_url"
            class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            alt="restaurant thumbnail"
          />
          <div v-else class="flex h-full w-full items-center justify-center text-xs font-medium text-slate-400">
            No Image
          </div>
        </div>
        <div class="flex-1 space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-base font-semibold leading-tight text-slate-900">
              {{ restaurant.title }}
            </h2>
            <span
              class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide"
              :class="restaurant.status==='visited'
                ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100'
                : 'bg-brand/10 text-brand font-semibold ring-1 ring-brand/30'"
            >
              {{ restaurant.status==='visited' ? 'Visited' : 'Wish' }}
            </span>
          </div>
          <div v-if="(restaurant.tags || []).length" class="flex flex-wrap gap-2">
            <span
              v-for="t in restaurant.tags || []"
              :key="t"
              class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              {{ t }}
            </span>
          </div>
          <p class="text-xs font-medium uppercase tracking-[0.08em] text-slate-400">
            {{ restaurant.budget || 'Budget 未設定' }}
          </p>
        </div>
      </router-link>
      <button
        class="inline-flex shrink-0 items-center justify-center rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-brand hover:text-brand"
        @click="$emit('toggle')"
      >
        {{ restaurant.status==='visited' ? '未訪問に戻す' : 'Visited へ' }}
      </button>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{ restaurant: any }>()
defineEmits<{ (e: 'toggle'): void }>()
</script>
