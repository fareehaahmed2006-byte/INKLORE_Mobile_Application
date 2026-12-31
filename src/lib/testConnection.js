import { supabase } from './supabase';

export const testSupabaseConnection = async () => {
    const { data, error } = await supabase
        .from('artworks')
        .select('id, title')
        .limit(5);

    if (error) {
        console.log('Supabase connection error:', error.message);
    } else {
        console.log('Supabase connected successfully!');
        console.log('Artworks:', data);
    }
};