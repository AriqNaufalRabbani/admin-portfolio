import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

export default async function CertificatesPage() {
  const { data: certificates } = await supabase.from('certificates').select('*').order('year', { ascending: false });
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Certificates</h1>
        <Link href="/certificates/new" className="btn btn-primary">+ New</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {certificates?.map((c: any) => (
          <div key={c.id} className="card bg-base-100 shadow-md">
            {c.image && (
              <>
                {c.image.endsWith(".pdf") ? (
                  <iframe
                    src={`${c.image}#toolbar=0`}
                    className="w-full h-70 rounded border"
                    title={c.title}
                  />
                ) : (
                  <figure>
                    <img
                      src={c.image}
                      alt={c.title}
                      className="w-full h-64 object-cover rounded"
                    />
                  </figure>
                )}
              </>
            )}
            <div className="card-body">
              <h2 className="card-title">{c.title}</h2>
              <p className="line-clamp-3">{c.desc}</p>
              <div className="text-sm text-gray-500">{c.year} • {c.tag}</div>
              <div className="flex justify-end gap-2 mt-2">
                <Link href={`/certificates/${c.id}`} className="btn btn-sm">Edit</Link>
                <form action={`/certificates/${c.id}/delete`} method="post">
                  <button className="btn btn-sm btn-error">Delete</button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
