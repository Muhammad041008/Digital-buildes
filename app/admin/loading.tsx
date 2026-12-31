// Leads aane tak skeleton, phir asli dashboard fade-in hota hai.
export default function Loading() {
  return (
    <main className="wrap py-8" aria-busy="true" aria-label="Loading leads">
      <div className="bone h-9 w-40" />
      <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => <div key={i} className="bone h-20" />)}
      </div>
      <div className="bone h-11" />
      <div className="mt-5 space-y-2">{Array.from({ length: 5 }, (_, i) => <div key={i} className="bone h-14" />)}</div>
    </main>
  );
}
