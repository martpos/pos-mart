import { type ChartConfig } from '@/components/ui/chart';
import { DollarSign } from 'lucide-react';

export const chartConfig = {
  sales: {
    label: 'Sales',
    icon: DollarSign,
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;
