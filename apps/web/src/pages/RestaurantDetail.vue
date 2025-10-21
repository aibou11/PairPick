<template>
  <div class="min-h-screen bg-slate-50">
    <header class="sticky top-0 z-40 bg-gradient-to-r from-brand via-brand-600 to-brand-700 shadow">
      <div class="page flex items-center gap-4 px-5 py-4 text-white">
        <button
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg transition hover:bg-white/20"
          @click="$router.back()"
          aria-label="戻る"
        >←</button>
        <div class="min-w-0 flex-1">
          <p class="text-xs uppercase tracking-[0.4em] text-white/60">Restaurant</p>
          <h1 class="truncate text-lg font-semibold leading-tight">{{ r?.title || '詳細' }}</h1>
        </div>
        <button
          v-if="r"
          class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand shadow-md transition hover:bg-slate-50"
          @click="toggle"
        >
          {{ r.status==='visited' ? '未訪問に戻す' : 'Visited に登録' }}
        </button>
      </div>
    </header>

    <main class="page px-5 py-8 space-y-8">
      <section v-if="r" class="space-y-8">
        <div class="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-sm">
          <div class="aspect-[4/3] w-full bg-slate-100">
            <img
              v-if="r.image_url"
              :src="r.image_url"
              class="h-full w-full object-cover"
              alt="restaurant image"
            />
            <div v-else class="flex h-full w-full flex-col items-center justify-center gap-1 text-sm font-medium text-slate-400">
              <span class="text-3xl">📸</span>
              <span>写真がまだありません</span>
            </div>
          </div>
        </div>

        <div class="grid gap-6 lg:grid-cols-2">
          <div class="space-y-6">
            <div class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
              <h2 class="flex items-center justify-between text-base font-semibold text-slate-900">
                詳細
                <span
                  class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                  :class="r.status==='visited'
                    ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100'
                    : 'bg-brand/10 text-brand ring-1 ring-brand/30'"
                >
                  {{ r.status==='visited' ? 'Visited' : 'Wish' }}
                </span>
              </h2>
              <dl class="mt-4 space-y-4 text-sm text-slate-600">
                <div class="flex items-center justify-between">
                  <dt class="font-medium text-slate-500">予算</dt>
                  <dd class="text-base font-semibold text-slate-900">{{ r.budget || '未設定' }}</dd>
                </div>
                <div class="border-t border-slate-100 pt-3">
                  <dt class="font-medium text-slate-500">住所</dt>
                  <dd class="mt-1 text-sm text-slate-700">{{ r.address || '未登録' }}</dd>
                  <div v-if="r.address" class="mt-3">
                    <a
                      class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-brand hover:text-brand"
                      :href="mapUrl(r.address)"
                      target="_blank"
                      rel="noopener"
                    >
                      📍 Google マップで開く
                    </a>
                  </div>
                </div>
              </dl>
            </div>

            <div v-if="r.url" class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
              <h2 class="text-base font-semibold text-slate-900">公式サイト</h2>
              <p class="mt-2 break-all text-sm text-slate-600">{{ r.url }}</p>
              <a
                class="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-600"
                :href="r.url"
                target="_blank"
                rel="noopener"
              >
                サイトを開く
              </a>
            </div>

            <div class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
              <h2 class="text-base font-semibold text-slate-900">評価</h2>
              <p class="mt-1 text-sm text-slate-500">お気に入り度を星で記録しましょう。</p>
              <div class="mt-4 flex items-center gap-2">
                <button
                  v-for="i in 5"
                  :key="i"
                  class="text-2xl transition hover:scale-110"
                  @click="rate(i)"
                  :aria-label="`星${i}`"
                >
                  <span :class="(r.rating||0) >= i ? 'text-amber-400' : 'text-slate-300'">★</span>
                </button>
              </div>
            </div>
          </div>

          <div class="space-y-6">
            <div v-if="(r.tags || []).length" class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
              <h2 class="text-base font-semibold text-slate-900">タグ</h2>
              <div class="mt-3 flex flex-wrap gap-2">
                <span
                  v-for="t in r.tags || []"
                  :key="t"
                  class="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                >
                  {{ t }}
                </span>
              </div>
            </div>

            <PhotoUploader :restaurantId="r.id" />
            <CommentThread :restaurantId="r.id" />
          </div>
        </div>
      </section>

      <section v-else class="rounded-3xl border border-dashed border-slate-300 bg-white/70 py-12 text-center text-slate-500">
        <div class="text-4xl">⌛</div>
        <p class="mt-3 text-base font-semibold">読み込み中です</p>
        <p class="mt-1 text-sm">少々お待ちください。</p>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useRestaurantsStore } from '../stores/restaurants'
import CommentThread from '../components/CommentThread.vue'
import PhotoUploader from '../components/PhotoUploader.vue'

const route = useRoute()
const store = useRestaurantsStore()
const r = computed(() => store.byId(route.params.id as string))

async function toggle(){
  if (r.value) await store.toggleVisited(r.value.id)
}

function mapUrl(addr: string){
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}`
}

async function rate(v: number){
  if (!r.value) return
  await store.setRating(r.value.id, v)
}

onMounted(async () => {
  if (!store.list.length) await store.bootstrap()
})
</script>
