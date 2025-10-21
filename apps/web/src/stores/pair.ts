import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'
import { IS_DEMO } from '../lib/env'

type PairRow = {
  id: string
  name: string | null
  invite_token: string
}

export const usePairStore = defineStore('pair', {
  state: () => ({
    id: null as string | null,
    name: null as string | null,
    inviteToken: null as string | null,
  }),
  actions: {
    async fetchPair(){
      if (IS_DEMO) {
        this.id = this.id || 'demo-pair-0001'
        this.name = this.name ?? 'デモの私たち'
        this.inviteToken = this.inviteToken ?? 'demo-invite-token'
        return
      }
      const { data: pm } = await supabase
        .from('pair_members')
        .select('pair_id')
        .eq('user_id', (await supabase.auth.getUser()).data.user?.id || '')
        .maybeSingle()
      if (!pm?.pair_id) return
      const { data } = await supabase.from('pairs').select('*').eq('id', pm.pair_id).single<PairRow>()
      this.id = data?.id || null
      this.name = data?.name || null
      this.inviteToken = data?.invite_token || null
    },
    async createPair(name: string){
      if (IS_DEMO) {
        this.id = 'demo-pair-0001'; this.name = name; this.inviteToken = 'demo-invite-token'
        return
      }
      const userId = (await supabase.auth.getUser()).data.user?.id
      const { data: pair } = await supabase.from('pairs').insert({ name, owner_id: userId }).select('*').single<PairRow>()
      if (pair) {
        await supabase.from('pair_members').insert({ pair_id: pair.id, user_id: userId, role: 'owner' })
        this.id = pair.id; this.name = pair.name; this.inviteToken = pair.invite_token
      }
    },
    async updateName(name: string){
      if (!this.id) return
      if (IS_DEMO) { this.name = name; return }
      const { data } = await supabase.from('pairs').update({ name }).eq('id', this.id).select('*').single<PairRow>()
      this.name = data?.name || this.name
    },
    async joinByInvite(invite: string){
      if (IS_DEMO) {
        this.id = 'demo-pair-0001'; this.name = 'デモの私たち'; this.inviteToken = 'demo-invite-token'; return true
      }
      const { data: pair } = await supabase.from('pairs').select('*').eq('invite_token', invite).single<PairRow>()
      if (!pair) return false
      const userId = (await supabase.auth.getUser()).data.user?.id
      await supabase.from('pair_members').insert({ pair_id: pair.id, user_id: userId, role: 'partner' })
      this.id = pair.id; this.name = pair.name; this.inviteToken = pair.invite_token
      return true
    }
  }
})
