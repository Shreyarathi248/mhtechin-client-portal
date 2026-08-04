import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Logo } from '@/components/layout/AppLayout';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="h-16 border-b border-line bg-white flex items-center px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="font-semibold text-ink text-[15px]">MHTECHIN</span>
        </Link>
      </header>
      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <p className="text-7xl font-bold text-primary-500 tracking-tight">404</p>
        <h1 className="mt-4 text-2xl font-bold text-ink">Page not found</h1>
        <p className="mt-2 text-sm text-sub max-w-md">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link to="/"><Button leftIcon={<Home size={16} />}>Go Home</Button></Link>
          <Link to="/dashboard"><Button variant="secondary" leftIcon={<ArrowLeft size={16} />}>Back to Dashboard</Button></Link>
        </div>
      </div>
    </div>
  );
}
