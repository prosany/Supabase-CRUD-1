import { supabase } from '../../config/supabase.js';

export const ProductRepository = {
  create: (data) => supabase.from('products').insert(data).select(),

  findAll: () =>
    supabase.from('products').select('*').order('created_at', {
      ascending: false,
    }),

  findById: (id) => supabase.from('products').select('*').eq('id', id).single(),

  update: (id, data) =>
    supabase.from('products').update(data).eq('id', id).select(),

  remove: (id) => supabase.from('products').delete().eq('id', id).select(),
};
