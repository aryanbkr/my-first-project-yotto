import { GlassCard } from '@/components/ui/GlassCard';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-400 mt-1">Welcome back to YOTTO. Here is what is happening today.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard title="Total Revenue">
          <p className="text-4xl font-bold text-white">$124,500</p>
          <p className="text-sm text-green-400 mt-2">+14% from last month</p>
        </GlassCard>
        
        <GlassCard title="Active Projects">
          <p className="text-4xl font-bold text-white">12</p>
          <p className="text-sm text-indigo-400 mt-2">3 pending review</p>
        </GlassCard>
        
        <GlassCard title="New Customers">
          <p className="text-4xl font-bold text-white">84</p>
          <p className="text-sm text-green-400 mt-2">+7% from last month</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <GlassCard title="Recent Activity" className="min-h-[300px]">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-sm">JD</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Invoice paid</p>
                  <p className="text-xs text-gray-400">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
        
        <GlassCard title="Sales Overview" className="min-h-[300px]">
          <div className="flex items-center justify-center h-full text-gray-500">
            Chart visualization would go here
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
