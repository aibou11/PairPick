import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'
import { usePairStore } from './pair'
import { subscribePair } from '../lib/realtime'
import { v4 as uuidv4 } from 'uuid'
import { IS_DEMO } from '../lib/env'

type Photo = {
  id: string
  pair_id: string
  restaurant_id: string
  file_path: string
  created_at: string
  signed_url?: string
}

export const usePhotosStore = defineStore('photos', {
  state: () => ({ list: [] as Photo[] }),
  actions: {
    byRestaurant(id: string){ return this.list.filter(p => p.restaurant_id === id) },
    async bootstrap(){
      const pair = usePairStore(); if (!pair.id) await pair.fetchPair(); if (!pair.id) return
      if (IS_DEMO) { this.list = []; return }
      const { data } = await supabase.from('photos').select('*').eq('pair_id', pair.id).order('created_at')
      this.list = data || []
      await this.refreshSignedUrls()
      subscribePair(pair.id, {
        photos: async (p) => {
          const n = p.new as Photo | undefined
          const o = p.old as Photo | undefined
          if (p.eventType === 'INSERT' && n) this.list.push(n)
          if (p.eventType === 'DELETE' && o) this.list = this.list.filter(x => x.id !== o.id)
          await this.refreshSignedUrls()
        }
      })
    },
    async refreshSignedUrls(){
      const paths = this.list.map(p => p.file_path)
      if (!paths.length) return
      if (IS_DEMO) { return }
      const { data } = await supabase.storage.from('photos').createSignedUrls(paths, 3600)
      if (data) {
        const urlMap = new Map(data.map(d => [d.path, d.signedUrl]))
        this.list = this.list.map(p => ({ ...p, signed_url: urlMap.get(p.file_path) }))
      }
    },
    async upload(restaurantId: string, file: File, onProgress?: (p: number) => void){
      const pair = usePairStore(); if (!pair.id) await pair.fetchPair(); if (!pair.id) return
      if (IS_DEMO) {
        const ext = (file.name.split('.').pop() || 'webp').toLowerCase()
        const u = uuidv4()
        const filePath = `demo/${pair.id}/${restaurantId}/${u}.${ext}`
        const url = URL.createObjectURL(file)
        this.list.push({ id: `demo-p-${u}`, pair_id: pair.id, restaurant_id: restaurantId, file_path: filePath, created_at: new Date().toISOString(), signed_url: url })
        onProgress?.(100)
        return
      }
      const ext = (file.name.split('.').pop() || 'webp').toLowerCase()
      const u = uuidv4()
      const filePath = `photos/${pair.id}/${restaurantId}/${u}.${ext}`
      await supabase.from('photos').insert({ pair_id: pair.id, restaurant_id: restaurantId, file_path: filePath })
      await supabase.storage.from('photos').upload(filePath, file, { upsert: false })
      await this.bootstrap()
      onProgress?.(100)
    }
  }
})
