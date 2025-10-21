<template>
  <div class="min-h-screen bg-slate-50">
    <div class="page px-6 py-10 space-y-6">
      <header class="space-y-1">
        <span class="text-xs font-semibold uppercase tracking-[0.4em] text-brand">Settings</span>
        <h1 class="text-2xl font-semibold text-slate-900">設定</h1>
        <p class="text-sm text-slate-500">ペア情報や招待リンクの管理を行います。</p>
      </header>

      <section class="grid gap-6 lg:grid-cols-2">
        <div class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h2 class="text-base font-semibold text-slate-900">ペア名</h2>
          <p class="mt-1 text-sm text-slate-500">表示名を変更すると、アプリ全体に反映されます。</p>
          <div class="mt-4 space-y-3">
            <input
              v-model="name"
              class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
            />
            <button
              class="inline-flex w-full items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600 hover:shadow-xl disabled:cursor-not-allowed disabled:bg-brand/60"
              @click="save"
              :disabled="busy"
            >保存</button>
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h2 class="text-base font-semibold text-slate-900">招待リンク</h2>
          <p class="mt-1 text-sm text-slate-500">このリンクを共有すると、相手があなたのペアに参加できます。</p>
          <div class="mt-4 space-y-3">
            <div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              {{ inviteUrl || 'リンクはまだ発行されていません。ペアを作成してください。' }}
            </div>
            <button
              class="w-full rounded-full border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-600 transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300"
              @click="copy"
              :disabled="!inviteUrl"
            >
              リンクをコピー
            </button>
            <transition name="list">
              <p v-if="copied" class="text-center text-xs font-semibold text-emerald-500">コピーしました</p>
            </transition>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { usePairStore } from '../stores/pair'

const pair = usePairStore()
const name = ref('')
const busy = ref(false)
const inviteUrl = computed(() => pair.inviteToken ? `${location.origin}/pair?invite=${pair.inviteToken}` : '')
const copied = ref(false)

async function save(){
  busy.value = true
  await pair.updateName(name.value)
  busy.value = false
}
async function copy(){
  if(inviteUrl.value){
    await navigator.clipboard.writeText(inviteUrl.value)
    copied.value = true
    setTimeout(() => copied.value = false, 1500)
  }
}

onMounted(async () => {
  await pair.fetchPair()
  name.value = pair.name || ''
})
</script>
