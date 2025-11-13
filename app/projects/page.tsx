import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';

export default async function ProjectsPage() {
  const { data: projects } = await supabase.from('projects').select('*').order('title');
  // console.log(projects)
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Link href="/projects/new" className="btn btn-primary">+ New Project</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects?.map((p: any) => (
          <div key={p.id} className="card bg-base-100 shadow-md">
            {p.images?.[0] && <figure><img src={p.images[0]} alt={p.title} className="h-48 w-full object-cover" /></figure>}
            <div className="card-body">
              <h2 className="card-title">{p.title}</h2>
              <p className="line-clamp-3">{p.descr}</p>
              <div className="flex flex-wrap gap-1 text-sm text-gray-500">
                {p.tags?.map((t: string) => <span key={t} className="badge badge-outline">{t}</span>)}
              </div>
              <div className="mt-2">
                {p.github_url && <a href={p.github_url} target="_blank" rel="noreferrer" className="text-blue-500 text-sm underline">GitHub ↗</a>}
              </div>
              <div className="mt-2">
                {p.demo_url && <a href={p.demo_url} target="_blank" rel="noreferrer" className="text-blue-500 text-sm underline">Demo ↗</a>}
              </div>
              <div className="flex justify-end gap-2 mt-3">
                <Link href={`/projects/${p.id}`} className="btn btn-sm">Edit</Link>
                <form action={`/projects/${p.id}/delete`} method="post">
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
