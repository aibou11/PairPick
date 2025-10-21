<template>
  <nav class="fixed bottom-4 left-1/2 z-40 w-full max-w-2xl -translate-x-1/2 px-4" style="padding-bottom: calc(0.75rem + var(--safe-bottom));">
    <ul class="flex items-center justify-around gap-1 rounded-full border border-slate-200/70 bg-white/90 px-2 py-2 text-sm font-semibold text-slate-500 shadow-lg backdrop-blur">
      <li>
        <router-link
          to="/home"
          class="flex items-center gap-2 rounded-full px-4 py-2 transition"
          :class="$route.path.startsWith('/home') ? 'bg-brand text-white shadow' : 'hover:text-brand'"
        >
          <span>🏠</span>
          <span>Home</span>
        </router-link>
      </li>
      <li>
        <router-link
          to="/pair"
          class="flex items-center gap-2 rounded-full px-4 py-2 transition"
          :class="$route.path.startsWith('/pair') ? 'bg-brand text-white shadow' : 'hover:text-brand'"
        >
          <span>🤝</span>
          <span>Pair</span>
        </router-link>
      </li>
      <li>
        <router-link
          to="/settings"
          class="flex items-center gap-2 rounded-full px-4 py-2 transition"
          :class="$route.path.startsWith('/settings') ? 'bg-brand text-white shadow' : 'hover:text-brand'"
        >
          <span>⚙️</span>
          <span>設定</span>
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
</script>
