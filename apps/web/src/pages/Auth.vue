<template>
  <div class="min-h-screen bg-gradient-to-b from-brand/10 via-white to-white">
    <div class="page flex min-h-screen flex-col justify-center px-6 py-12">
      <div class="relative overflow-hidden rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-xl backdrop-blur">
        <div class="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/10 blur-3xl"></div>
        <div class="relative space-y-6">
          <header class="space-y-2 text-center">
            <span class="text-xs font-semibold uppercase tracking-[0.3em] text-brand">PairPick</span>
            <h1 class="text-2xl font-semibold text-slate-900">Magic Link でサインイン</h1>
            <p class="text-sm text-slate-500">メールアドレスを入力するとワンクリックでログインできるリンクを送信します。</p>
          </header>

          <form @submit.prevent="sendMagicLink" class="space-y-4">
            <label class="block text-sm font-medium text-slate-600">
              メールアドレス
              <input
                v-model="email"
                type="email"
                required
                placeholder="you@example.com"
                class="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-800 shadow-sm outline-none transition focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20"
              />
            </label>
            <button
              class="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600 hover:shadow-xl disabled:cursor-not-allowed disabled:bg-brand/60"
              :disabled="loading"
            >
              Magic Link を送信
            </button>
          </form>

          <transition name="list">
            <div
              v-if="sent"
              class="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-600"
            >
              メールを確認してください。Magic Link は数分以内に届きます。
            </div>
          </transition>

          <div v-if="isDemo" class="space-y-2 pt-2 text-center">
            <p class="text-xs text-slate-400">アカウントがなくても機能を体験できます。</p>
            <button
              class="w-full rounded-full border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-brand"
              @click="$router.push('/home')"
            >
              デモとして見る
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'
import { useUserStore } from '../stores/user'
import { IS_DEMO } from '../lib/env'

const email = ref('')
const sent = ref(false)
const loading = ref(false)
const userStore = useUserStore()
const isDemo = IS_DEMO

async function sendMagicLink() {
  loading.value = true
  const { error } = await supabase.auth.signInWithOtp({ email: email.value })
  loading.value = false
  sent.value = !error
}

onMounted(async () => {
  await userStore.bootstrapSession()
})
</script>
