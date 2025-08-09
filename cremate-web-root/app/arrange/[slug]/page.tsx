import IntakeForm from './ui/IntakeForm';
export default function ArrangePage({ params }:{ params:{ slug: string }}){
  // fetch funeral home by slug on server in real app
  const mockHome = { id:'home_demo', name:'Demo Funeral Home', state:'SC' };
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-bold">Arrange a Cremation — {mockHome.name}</h1>
      <IntakeForm funeralHomeId={mockHome.id} />
    </main>
  );
}
