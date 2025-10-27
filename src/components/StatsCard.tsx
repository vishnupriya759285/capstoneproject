import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconBg?: string;
  change?: string;
}

export default function StatsCard({ title, value, icon: Icon, iconBg = 'bg-purple-100', change }: StatsCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm mb-1">{title}</p>
          <p className="text-gray-900">{value}</p>
          {change && (
            <p className="text-green-600 text-sm mt-1">{change}</p>
          )}
        </div>
        <div className={`${iconBg} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-[#7C3AED]" />
        </div>
      </div>
    </Card>
  );
}
