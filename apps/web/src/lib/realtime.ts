import { supabase } from './supabase'

export function subscribePair(pairId: string, handlers: {
  restaurants?: (payload: any) => void,
  comments?: (payload: any) => void,
  photos?: (payload: any) => void,
}) {
  const channel = supabase.channel(`pair:${pairId}`)
  channel.on('postgres_changes', { event: '*', schema: 'public', table: 'restaurants', filter: `pair_id=eq.${pairId}` }, (p) => handlers.restaurants?.(p))
  channel.on('postgres_changes', { event: '*', schema: 'public', table: 'comments', filter: `pair_id=eq.${pairId}` }, (p) => handlers.comments?.(p))
  channel.on('postgres_changes', { event: '*', schema: 'public', table: 'photos', filter: `pair_id=eq.${pairId}` }, (p) => handlers.photos?.(p))
  channel.subscribe()
  return () => channel.unsubscribe()
}

