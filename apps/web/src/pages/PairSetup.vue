<template>
  <div class="min-h-screen bg-slate-50">
    <div class="page px-6 py-10 space-y-6">
      <header class="space-y-1 text-center">
        <span class="text-xs font-semibold uppercase tracking-[0.4em] text-brand">Pair</span>
        <h1 class="text-2xl font-semibold text-slate-900">ペア設定</h1>
        <p class="text-sm text-slate-500">ふたり専用のスペースを作成し、招待リンクを共有しましょう。</p>
      </header>

      <section class="grid gap-6 lg:grid-cols-2">
        <div class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h2 class="text-base font-semibold text-slate-900">ペアを作成</h2>
          <p class="mt-1 text-sm text-slate-500">ペア名は後から変更できます。</p>
          <div class="mt-4 space-y-4">
            <label class="block text-sm font-medium text-slate-600">
              ペア名
              <input
                v-model="pairName"
                placeholder="例：私たち"
                class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
              />
            </label>
            <button
              class="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600 hover:shadow-xl disabled:cursor-not-allowed disabled:bg-brand/60"
              @click="createPair"
              :disabled="busy"
            >
              ペアを作成
            </button>
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h2 class="text-base font-semibold text-slate-900">招待リンクを共有</h2>
          <p class="mt-1 text-sm text-slate-500">作成したペアのリンクを送って、一緒にリストを管理しましょう。</p>
          <div class="mt-4 space-y-3">
            <div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              {{ inviteUrl || 'ペアを作成するとリンクが表示されます' }}
            </div>
            <button
              class="w-full rounded-full border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-600 transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300"
              type="button"
              @click="copy"
              :disabled="!inviteUrl"
            >
              リンクをコピー
            </button>
            <transition name="list">
              <p
                v-if="copied"
                class="text-center text-xs font-semibold text-emerald-500"
              >コピーしました</p>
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
import { useRoute, useRouter } from 'vue-router'

const pair = usePairStore()
const route = useRoute()
const router = useRouter()
const pairName = ref('私たち')
const busy = ref(false)

const inviteUrl = computed(() => pair.inviteToken ? `${location.origin}/pair?invite=${pair.inviteToken}` : '')
const copied = ref(false)

async function createPair() {
  busy.value = true
  await pair.createPair(pairName.value)
  busy.value = false
}

async function copy() {
  if (inviteUrl.value) {
    await navigator.clipboard.writeText(inviteUrl.value)
    copied.value = true
    setTimeout(() => copied.value = false, 1500)
  }
}

onMounted(async () => {
  const invite = route.query.invite as string | undefined
  if (invite) {
    const ok = await pair.joinByInvite(invite)
    if (ok) router.replace('/home')
  }
})
</script>
