<template>
  <section class="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-sm">
    <h2 class="text-base font-semibold text-slate-900">写真</h2>
    <p class="mt-1 text-sm text-slate-500">訪れたときの雰囲気や料理の写真をアップロードして共有しましょう。</p>
    <label class="mt-4 flex cursor-pointer items-center justify-center gap-3 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-6 text-sm font-semibold text-slate-500 transition hover:border-brand/60 hover:bg-brand/5">
      <input
        type="file"
        class="hidden"
        accept="image/png,image/jpeg,image/webp"
        @change="onFile"
      />
      <span class="text-xl">📷</span>
      <span>写真を選択</span>
    </label>
    <div v-if="progress>0 && progress<100" class="mt-4">
      <p class="text-xs font-semibold text-brand">アップロード中: {{ progress }}%</p>
      <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div class="h-full bg-brand transition-all" :style="{ width: progress + '%' }"></div>
      </div>
    </div>
    <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
      <figure
        v-for="p in photos.byRestaurant(restaurantId)"
        :key="p.id"
        class="overflow-hidden rounded-3xl bg-slate-100"
      >
        <img
          :src="p.signed_url || placeholder(p.file_path)"
          class="h-32 w-full object-cover"
          loading="lazy"
        />
      </figure>
      <p v-if="photos.byRestaurant(restaurantId).length===0" class="col-span-full text-center text-xs text-slate-400">
        まだ写真がありません。
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePhotosStore } from '../stores/photos'

const props = defineProps<{ restaurantId: string }>()
const photos = usePhotosStore()
const progress = ref(0)

function placeholder(_path: string){
  return ''
}

async function onFile(e: Event){
  const f = (e.target as HTMLInputElement).files?.[0]
  if (!f) return
  progress.value = 10
  await photos.upload(props.restaurantId, f, (p) => progress.value = p)
  progress.value = 100
}
</script>
