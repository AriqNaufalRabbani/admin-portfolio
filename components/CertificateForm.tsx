'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

type Props = { id?: string; initialData?: any };

export default function CertificateForm({ id, initialData }: Props) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: initialData?.title || '',
    desc: initialData?.desc || '',
    year: initialData?.year || '',
    tag: initialData?.tag || '',
    image: initialData?.image || ''
  });
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fileName = `${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from('certificates').upload(fileName, file);
      if (error) throw error;
      const { data } = supabase.storage.from('certificates').getPublicUrl(fileName);
      setForm(prev => ({ ...prev, image: data.publicUrl }));
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { ...form, year: form.year ? Number(form.year) : null };
    if (id) {
      await supabase.from('certificates').update(payload).eq('id', id);
    } else {
      await supabase.from('certificates').insert(payload);
    }
    router.push('/certificates');
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className='space-y-4 max-w-2xl mx-auto p-4 bg-base-100 rounded shadow'>
      <input className='input input-bordered w-full' placeholder='Title' value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      <textarea className='textarea textarea-bordered w-full' placeholder='Description' value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} />
      <input className='input input-bordered w-full' placeholder='Year' type='number' value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
      <input className='input input-bordered w-full' placeholder='Tag' value={form.tag} onChange={e => setForm({ ...form, tag: e.target.value })} />
      <input type='file' accept="image/*,.pdf" onChange={handleUpload} className='file-input w-full' />
      {uploading && <p className='text-sm text-gray-500'>Uploading...</p>}
      {form.image && <img src={form.image} alt='' className='w-32 rounded' />}
      <button className='btn btn-primary w-full' type='submit'>{id ? 'Update' : 'Create'}</button>
    </form>
  );
}
