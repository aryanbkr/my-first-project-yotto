import { Hero3DScene } from '@/components/3d/Hero3DScene';
import { GlassCard } from '@/components/ui/GlassCard';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen bg-[#050505] overflow-hidden text-white">
      {/* 3D Background */}
      <Hero3DScene />

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-24">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
            Build. Manage. Scale.
            <br />
            <span className="text-white">All in One.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl">
            YOTTO is the ultimate platform for modern businesses. Website Builder, CRM, and ERP unified in one visually stunning experience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <Link 
              href="/dashboard"
              className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-lg text-center transition-all shadow-lg shadow-indigo-500/25"
            >
              Enter Dashboard
            </Link>
            <Link 
              href="/builder"
              className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-medium text-lg text-center transition-all"
            >
              Try Website Builder
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
          <GlassCard title="Next-Gen Website Builder" delay={0.1}>
            <p>Drag and drop components to build stunning, high-performance websites in minutes without code.</p>
          </GlassCard>
          
          <GlassCard title="Unified CRM & Sales" delay={0.2}>
            <p>Manage customer pipelines, track sales, and automate marketing directly from the platform.</p>
          </GlassCard>
          
          <GlassCard title="Real-time Analytics" delay={0.3}>
            <p>Make data-driven decisions with real-time insights, 3D visualizations, and customized reporting.</p>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}


