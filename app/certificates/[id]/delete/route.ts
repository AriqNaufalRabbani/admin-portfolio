import { supabase } from '@/lib/supabaseClient';
import { redirect } from 'next/navigation';

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // ✅ Gunakan id yang sudah di-unpack
  const { error } = await supabase.from('certificates').delete().eq('id', id);

  if (error) {
    console.error('Delete failed:', error.message);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
  redirect('/certificates');
}
