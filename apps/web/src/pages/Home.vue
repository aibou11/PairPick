<template>
  <div class="min-h-screen bg-slate-50">
    <!-- Top Bar -->
    <header class="sticky top-0 z-40">
      <div class="bg-gradient-to-r from-brand via-brand-600 to-brand-700 shadow">
        <div class="page px-5 py-4 flex items-center gap-4 text-white">
          <button
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg transition hover:bg-white/20"
            @click="$router.push('/settings')"
            aria-label="設定"
          >⚙︎</button>
          <div class="flex flex-col">
            <span class="text-xs uppercase tracking-wider text-white/70">PairPick</span>
            <h1 class="text-lg font-semibold leading-tight">二人の「行きたい」をスマートに管理</h1>
          </div>
          <div class="ml-auto hidden sm:block">
            <button
              class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand shadow-md transition hover:bg-slate-50"
              @click="openAdd"
            >
              <span class="text-lg leading-none">＋</span>
              <span>お店を追加</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Content -->
    <main class="page bottom-pad px-5 pb-28 pt-6 space-y-6">
      <section class="rounded-3xl border border-slate-200/70 bg-white/90 p-5 shadow-sm backdrop-blur">
        <div class="flex flex-col gap-4">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div class="flex items-center rounded-full bg-slate-100 p-1 text-sm font-semibold text-slate-500 shadow-inner">
              <button
                type="button"
                class="flex-1 rounded-full px-4 py-2 transition"
                :class="tab==='wish' ? 'bg-white text-brand shadow' : 'hover:text-slate-700'"
                @click="tab='wish'"
              >行きたい</button>
              <button
                type="button"
                class="flex-1 rounded-full px-4 py-2 transition"
                :class="tab==='visited' ? 'bg-white text-brand shadow' : 'hover:text-slate-700'"
                @click="tab='visited'"
              >Visited</button>
            </div>
            <div class="sm:ml-auto">
              <p class="text-xs text-slate-400">
                タグや店名で検索して、次のデート先を素早く見つけましょう。
              </p>
            </div>
          </div>
          <label class="relative block">
            <span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-base text-slate-400">🔎</span>
            <input
              v-model="q"
              type="search"
              placeholder="検索（店名・タグ）"
              class="w-full rounded-2xl border border-slate-200 bg-slate-50/80 py-3 pl-11 pr-4 text-sm text-slate-700 shadow-sm outline-none transition focus:border-brand/70 focus:bg-white focus:ring-4 focus:ring-brand/20"
            />
          </label>
        </div>
      </section>

      <section class="space-y-4 pb-16">
        <div v-if="loading" class="space-y-3">
          <div
            v-for="i in 4"
            :key="i"
            class="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm animate-pulse"
          >
            <div class="h-16 w-16 rounded-2xl bg-slate-200" />
            <div class="flex-1 space-y-2">
              <div class="h-3 w-3/4 rounded-full bg-slate-200" />
              <div class="h-3 w-1/2 rounded-full bg-slate-100" />
            </div>
            <div class="h-9 w-24 rounded-full bg-slate-100" />
          </div>
        </div>

        <transition-group name="list" tag="div" class="grid gap-3">
          <RestaurantCard
            v-for="r in filtered"
            :key="r.id"
            :restaurant="r"
            @toggle="toggleStatus(r.id)"
          />
        </transition-group>

        <div v-if="!loading && filtered.length===0" class="rounded-3xl border border-dashed border-slate-300 bg-white/70 py-12 text-center text-slate-500">
          <div class="mb-3 text-4xl">🍽️</div>
          <p class="text-base font-semibold">まだ何も登録されていません</p>
          <p class="mt-1 text-sm">右下の「追加」ボタンから気になるお店を記録しましょう。</p>
        </div>
      </section>
    </main>

    <!-- FAB -->
    <button
      class="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-base font-semibold text-white shadow-xl transition hover:bg-brand-600 focus:outline-none focus:ring-4 focus:ring-brand/30 sm:hidden"
      @click="openAdd"
    >
      <span class="text-xl leading-none">＋</span>
      <span>追加</span>
    </button>

    <AddRestaurantSheet v-if="showAdd" @close="showAdd=false" @save="addRestaurant" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRestaurantsStore } from '../stores/restaurants'
import RestaurantCard from '../components/RestaurantCard.vue'
import AddRestaurantSheet from '../components/AddRestaurantSheet.vue'

const store = useRestaurantsStore()
const tab = ref<'wish'|'visited'>('wish')
const q = ref('')
const showAdd = ref(false)

const loading = ref(true)
const filtered = computed(() => store.list
  .filter(r => r.status === tab.value)
  .filter(r => {
    const query = q.value.trim().toLowerCase()
    if (!query) return true
    const inTitle = r.title.toLowerCase().includes(query)
    const inTags = (r.tags || []).some(t => t.toLowerCase().includes(query))
    return inTitle || inTags
  })
  .sort((a,b) => (a.order_key ?? 0) - (b.order_key ?? 0) || (b.updated_at?.localeCompare(a.updated_at ?? '') ?? 0))
)

function openAdd(){ showAdd.value = true }

async function addRestaurant(payload: any){
  await store.add(payload)
  showAdd.value = false
}

async function toggleStatus(id: string){
  await store.toggleVisited(id)
}

onMounted(async () => {
  await store.bootstrap()
  loading.value = false
})
</script>
