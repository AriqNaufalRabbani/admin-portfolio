import ProjectForm from '@/components/ProjectForm';
import { supabase } from '@/lib/supabaseClient';

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; // ✅ Unwrap promise
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(error);
    return <div>Error loading project</div>;
  }
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit Project</h1>
      <ProjectForm id={id} initialData={data} />
    </div>
  );
}
