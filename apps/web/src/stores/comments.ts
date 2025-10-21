import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'
import { subscribePair } from '../lib/realtime'
import { usePairStore } from './pair'
import { computed } from 'vue'
import { IS_DEMO } from '../lib/env'

type Comment = {
  id: string
  pair_id: string
  restaurant_id: string
  author_id: string | null
  content: string
  created_at: string
}

export const useCommentsStore = defineStore('comments', {
  state: () => ({ list: [] as Comment[] }),
  actions: {
    async bootstrap(){
      const pair = usePairStore(); if (!pair.id) await pair.fetchPair(); if (!pair.id) return
      if (IS_DEMO) { this.list = []; return }
      const { data } = await supabase.from('comments').select('*').eq('pair_id', pair.id).order('created_at')
      this.list = data || []
      subscribePair(pair.id, {
        comments: (p) => {
          const n = p.new as Comment | undefined
          const o = p.old as Comment | undefined
          if (p.eventType === 'INSERT' && n) this.list.push(n)
          if (p.eventType === 'DELETE' && o) this.list = this.list.filter(x => x.id !== o.id)
        }
      })
    },
    byRestaurant(id: string){ return this.list.filter(c => c.restaurant_id === id) },
    byRestaurantComputed(getId: () => string){
      return computed(() => this.list.filter(c => c.restaurant_id === getId()))
    },
    async add(restaurantId: string, content: string){
      const pair = usePairStore(); if (!pair.id) await pair.fetchPair(); if (!pair.id) return
      if (IS_DEMO) {
        this.list.push({ id: `demo-c-${Date.now()}`, pair_id: pair.id, restaurant_id: restaurantId, author_id: null, content, created_at: new Date().toISOString() })
        return
      }
      const { data } = await supabase.from('comments').insert({ pair_id: pair.id, restaurant_id: restaurantId, content }).select('*').single<Comment>()
      if (data) this.list.push(data)
    }
  }
})
