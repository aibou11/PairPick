import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as null | { id: string, email?: string }
  }),
  actions: {
    async bootstrapSession() {
      const { data: { session } } = await supabase.auth.getSession()
      this.user = session?.user ? { id: session.user.id, email: session.user.email ?? undefined } : null
    },
    async signOut(){
      await supabase.auth.signOut()
      this.user = null
    }
  }
})

