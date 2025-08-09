export default function SignPage({ params }:{ params:{ intakeId:string }}){
  async function start(){
    await fetch('/api/esign/send', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ intakeId: params.intakeId })});
    window.location.href = '/arrange/pay/' + params.intakeId;
  }
  return (<main className="p-8"><h1 className="text-2xl font-bold">Signature</h1><p>We will email you the DocuSign envelope to sign.</p><button className="mt-4 bg-black text-white px-4 py-2 rounded" onClick={start}>Send for Signature</button></main>);
}
