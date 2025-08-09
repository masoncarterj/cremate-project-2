'use client';
import { useForm } from 'react-hook-form';
import { useMemo, useEffect, useState } from 'react';
import { getStateRule } from '@/lib/rules';
import CremationAgreement from '@/components/CremationAgreement';
import SignaturePad from '@/components/SignaturePad';
import { uploadViaPresigned } from '@/lib/s3-client';

type FormVals = {
  state: string;
  arrangerName: string;
  arrangerEmail: string;
  arrangerPhone: string;
  decedentName: string;
  decedentDOB?: string;
  decedentDOD?: string;
  relationship?: string;
  urnSku?: string;
  deathCertificate?: FileList;
  idFront?: FileList;
  idBack?: FileList;
};

export default function IntakeForm({ funeralHomeId }:{ funeralHomeId:string }){
  const { register, handleSubmit, watch } = useForm<FormVals>({ defaultValues: { state:'SC' }});
  const state = watch('state');
  const rules = useMemo(()=> getStateRule(state), [state]);
  const [agreementKey, setAgreementKey] = useState<string|undefined>(rules?.agreementTemplate);
  useEffect(()=> setAgreementKey(rules?.agreementTemplate), [rules]);

  const onSubmit = async (vals: FormVals) => {
    const r = await fetch('/api/intakes', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ ...vals, funeralHomeId }) });
    const intake = await r.json();

    const files = [
      { list: vals.deathCertificate, kind:'DEATH_CERTIFICATE' },
      { list: vals.idFront, kind:'ID_FRONT' },
      { list: vals.idBack, kind:'ID_BACK' },
    ];
    for(const f of files){
      if(!f.list || f.list.length===0) continue;
      const file = f.list[0];
      const presign = await fetch(`/api/uploads/presign?intakeId=${intake.id}&kind=${f.kind}&name=${encodeURIComponent(file.name)}&type=${encodeURIComponent(file.type)}`).then(r=>r.json());
      await uploadViaPresigned(presign, file);
      await fetch('/api/uploads/commit', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ intakeId: intake.id, kind: f.kind, storageKey: presign.key, url: presign.publicUrl })});
    }

    window.location.href = `/arrange/sign/${intake.id}`; // DocuSign step
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium">State</label>
        <select {...register('state',{required:true})} className="mt-1 border rounded p-2 w-full">
          {['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'].map(s=> <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <input className="border p-2 rounded" placeholder="Arranger Name" {...register('arrangerName',{required:true})}/>
        <input className="border p-2 rounded" placeholder="Arranger Email" type="email" {...register('arrangerEmail',{required:true})}/>
        <input className="border p-2 rounded" placeholder="Arranger Phone" {...register('arrangerPhone',{required:true})}/>
        <input className="border p-2 rounded" placeholder="Decedent Name" {...register('decedentName',{required:true})}/>
        <input className="border p-2 rounded" type="date" {...register('decedentDOB')}/>
        <input className="border p-2 rounded" type="date" {...register('decedentDOD')}/>
      </div>

      {rules?.extraQuestions?.map(q => (
        <div key={q.name}>
          <label className="block text-sm font-medium">{q.label}</label>
          {q.type === 'select' ? (
            <select {...register(q.name as any, { required: q.required })} className="border p-2 rounded w-full">
              <option value="">Select…</option>
              {q.options?.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input className="border p-2 rounded w-full" {...register(q.name as any, { required: q.required })}/>
          )}
        </div>
      ))}

      {rules && rules.requiresWitnesses>0 && (
        <div className="rounded border p-3">
          <p className="font-medium mb-2">Witnesses required: {rules.requiresWitnesses}</p>
          {Array.from({length: rules.requiresWitnesses}).map((_,i)=>(
            <div key={i} className="border rounded p-3 mb-2">
              <input className="border p-2 rounded w-full mb-2" placeholder={`Witness #${i+1} Name`} />
              <SignaturePad name={`witness_${i}_sig`}/>
            </div>
          ))}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {rules?.requiresDeathCertificate && (<div><label>Death Certificate</label><input type="file" accept=".pdf,image/*" {...register('deathCertificate')}/></div>)}
        {rules?.requiresIDUploads && (<><div><label>ID Front</label><input type="file" accept="image/*,.pdf" {...register('idFront')}/></div><div><label>ID Back</label><input type="file" accept="image/*,.pdf" {...register('idBack')}/></div></>)}
      </div>

      <CremationAgreement templateKey={agreementKey} variables={{ decedentName: (watch('decedentName')||''), arrangerName:(watch('arrangerName')||''), state: state||'', date: new Date().toLocaleDateString() }} />

      <button className="px-4 py-2 bg-black text-white rounded">Continue</button>
    </form>
  );
}
