import CertificateForm from '@/components/CertificateForm';
import { supabase } from '@/lib/supabaseClient';

export default async function EditCertificate({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { data } = await supabase
    .from('certificates')
    .select('*')
    .eq('id', id)
    .single();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit Certificate</h1>
      <CertificateForm id={id} initialData={data} />
    </div>
  );
}

