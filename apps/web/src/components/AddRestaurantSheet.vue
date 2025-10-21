<template>
  <div
    class="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm"
    @click.self="$emit('close')"
  >
    <div
      class="w-full max-w-2xl rounded-t-3xl border border-slate-200 bg-white p-6 shadow-xl"
      style="padding-bottom: calc(2rem + var(--safe-bottom));"
    >
      <div class="mx-auto mb-5 h-1.5 w-12 rounded-full bg-slate-200"></div>
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2 class="text-lg font-semibold text-slate-900">お店を追加</h2>
          <p class="mt-1 text-sm text-slate-500">行きたいお店の情報をシェアして、候補リストを充実させましょう。</p>
        </div>
        <button
          class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
          type="button"
          @click="$emit('close')"
          aria-label="閉じる"
        >✕</button>
      </div>
      <form @submit.prevent="save" class="mt-6 space-y-4">
        <label class="block text-sm font-medium text-slate-600">
          店名
          <input
            v-model="form.title"
            required
            placeholder="例：トラットリア・ビアンカ"
            class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
          />
        </label>
        <label class="block text-sm font-medium text-slate-600">
          URL
          <input
            v-model="form.url"
            placeholder="https://"
            class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
          />
        </label>
        <label class="block text-sm font-medium text-slate-600">
          タグ
          <input
            v-model="tagsInput"
            placeholder="イタリアン, デート, 記念日"
            class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
          />
        </label>
        <label class="block text-sm font-medium text-slate-600">
          予算目安
          <select
            v-model="form.budget"
            class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
          >
            <option value="">選択してください</option>
            <option>~¥1000</option>
            <option>¥1000-3000</option>
            <option>¥3000+</option>
          </select>
        </label>
        <label class="block text-sm font-medium text-slate-600">
          メモ
          <textarea
            v-model="form.note"
            rows="3"
            placeholder="おすすめのメニューや雰囲気などをメモ"
            class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
          ></textarea>
        </label>
        <div class="grid grid-cols-2 gap-3 pt-2">
          <button
            class="rounded-full border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
            type="button"
            @click="$emit('close')"
          >キャンセル</button>
          <button
            class="rounded-full bg-brand py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600 hover:shadow-xl"
            type="submit"
          >追加</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { urlValidator, tagsValidator } from '../utils/validators'

const emit = defineEmits<{ (e:'close'): void, (e:'save', payload: any): void }>()

const form = reactive({ title: '', url: '', tags: [] as string[], budget: '', note: '' })
const tagsInput = ref('')

watch(tagsInput, (v) => {
  const tags = v.split(',').map(s => s.trim()).filter(Boolean)
  form.tags = tagsValidator(tags)
})

function save(){
  if (form.url && !urlValidator(form.url)) return
  emit('save', { ...form })
}

function onEsc(e: KeyboardEvent){
  if (e.key === 'Escape') emit('close')
}

onMounted(() => window.addEventListener('keydown', onEsc))
onBeforeUnmount(() => window.removeEventListener('keydown', onEsc))
</script>
