<template>
  <section class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
    <h2 class="text-base font-semibold text-slate-900">コメント</h2>
    <p class="mt-1 text-sm text-slate-500">お店に関するメモや感想を残して共有しましょう。</p>
    <div class="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
      <div
        v-for="c in list"
        :key="c.id"
        class="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
      >
        <p class="whitespace-pre-line">{{ c.content }}</p>
        <p class="mt-2 text-xs text-slate-400">{{ new Date(c.created_at).toLocaleString() }}</p>
      </div>
      <p v-if="list.length===0" class="text-center text-xs text-slate-400">まだコメントはありません。</p>
    </div>
    <form class="mt-6 space-y-3" @submit.prevent="post">
      <textarea
        v-model="content"
        rows="3"
        placeholder="コメントを入力"
        class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
      ></textarea>
      <div class="flex justify-end">
        <button
          class="inline-flex items-center rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600"
        >送信</button>
      </div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useCommentsStore } from '../stores/comments'

const props = defineProps<{ restaurantId: string }>()
const comments = useCommentsStore()
const content = ref('')

const list = comments.byRestaurantComputed(() => props.restaurantId)

async function post(){
  const text = content.value.trim()
  if (!text) return
  await comments.add(props.restaurantId, text)
  content.value = ''
}

onMounted(async () => {
  await comments.bootstrap()
})
</script>
