import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'
import { subscribePair } from '../lib/realtime'
import { usePairStore } from './pair'
import { IS_DEMO } from '../lib/env'

type Restaurant = {
  id: string
  pair_id: string
  status: 'wish'|'visited'
  title: string
  url: string | null
  image_url: string | null
  tags: string[] | null
  budget: string | null
  address: string | null
  visited_at: string | null
  rating: number | null
  note: string | null
  order_key: number | null
  updated_at?: string
}

export const useRestaurantsStore = defineStore('restaurants', {
  state: () => ({ list: [] as Restaurant[] }),
  actions: {
    async bootstrap(){
      const pair = usePairStore()
      if (IS_DEMO) {
        await pair.fetchPair()
        this.list = [
          { id: 'r1', pair_id: pair.id!, status: 'wish', title: 'トラットリア Demo', url: null, image_url: null, tags: ['イタリアン'], budget: '¥3000', address: '渋谷', visited_at: null, rating: null, note: 'ピザが美味しい', order_key: 1, updated_at: new Date().toISOString() },
          { id: 'r2', pair_id: pair.id!, status: 'wish', title: '寿司 Demo', url: null, image_url: null, tags: ['寿司'], budget: '¥5000', address: '銀座', visited_at: null, rating: null, note: '', order_key: 2, updated_at: new Date().toISOString() },
          { id: 'r3', pair_id: pair.id!, status: 'visited', title: '焼肉 Demo', url: null, image_url: null, tags: ['焼肉'], budget: '¥6000', address: '新宿', visited_at: new Date().toISOString().slice(0,10), rating: 5, note: 'また行きたい', order_key: 1, updated_at: new Date().toISOString() },
        ]
        return
      }
      if (!pair.id) await pair.fetchPair()
      if (!pair.id) return
      const { data } = await supabase.from('restaurants').select('*').eq('pair_id', pair.id)
      this.list = data as any[] || []
      subscribePair(pair.id, {
        restaurants: (p) => {
          const newRow = (p.new as Restaurant | undefined)
          const oldRow = (p.old as Restaurant | undefined)
          if (p.eventType === 'INSERT' && newRow) this.list.push(newRow)
          if (p.eventType === 'UPDATE' && newRow) {
            const i = this.list.findIndex(r => r.id === newRow.id)
            if (i >= 0) this.list[i] = newRow
          }
          if (p.eventType === 'DELETE' && oldRow) {
            this.list = this.list.filter(r => r.id !== oldRow.id)
          }
        }
      })
    },
    byId(id: string){ return this.list.find(r => r.id === id) },
    async add(payload: Partial<Restaurant>){
      const pair = usePairStore(); if (!pair.id) await pair.fetchPair(); if (!pair.id) return
      const maxOrder = Math.max(0, ...this.list.filter(r => r.status==='wish').map(r => Number(r.order_key || 0)))
      const insert = { ...payload, id: `demo-${Date.now()}`, pair_id: pair.id, status: 'wish', order_key: maxOrder + 1 } as Restaurant
      if (IS_DEMO) { this.list.push(insert); return }
      const { data } = await supabase.from('restaurants').insert(insert).select('*').single<Restaurant>()
      if (data) this.list.push(data)
    },
    async toggleVisited(id: string){
      const r = this.byId(id); if (!r) return
      const toVisited = r.status === 'wish'
      const patch: Partial<Restaurant> = toVisited ? { status: 'visited', visited_at: new Date().toISOString().slice(0,10) } : { status: 'wish' }
      if (IS_DEMO) {
        const idx = this.list.findIndex(x => x.id === id)
        if (idx >= 0) this.list[idx] = { ...this.list[idx], ...(patch as any) }
        return
      }
      const { data } = await supabase.from('restaurants').update(patch).eq('id', id).select('*').single<Restaurant>()
      if (!data) return
      const idx = this.list.findIndex(x => x.id === id)
      if (idx >= 0) this.list[idx] = data
    },
    async setRating(id: string, rating: number){
      const r = this.byId(id); if (!r) return
      if (IS_DEMO) {
        const idx = this.list.findIndex(x => x.id === id)
        if (idx >= 0) this.list[idx] = { ...this.list[idx], rating }
        return
      }
      const { data } = await supabase.from('restaurants').update({ rating }).eq('id', id).select('*').single<Restaurant>()
      if (!data) return
      const idx = this.list.findIndex(x => x.id === id)
      if (idx >= 0) this.list[idx] = data
    }
  }
})
