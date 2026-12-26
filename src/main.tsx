import { StrictMode, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import CostCalculator from './components/CostCalculator';
import './index.css';

const configured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);
const Connected = lazy(() => import('./Connected'));

function Preview() {
  return <main style={{minHeight:'100vh', background:'#0c1224', padding:'4vw', color:'white'}}>
    <h1 className="text-3xl font-bold">University planner</h1>
    <p className="my-5" role="status">Local calculator · No account connected. Entries disappear on reload. Use your own exchange rate.</p>
    <CostCalculator />
  </main>;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<p>Opening planner…</p>}>
      {configured ? <Connected /> : <Preview />}
    </Suspense>
  </StrictMode>
);
