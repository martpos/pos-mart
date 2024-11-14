import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';
import { CircularProgress } from '../_components/circular-progress';
import { DATA_PLAN_USAGE_MOCK, DETAILS_PLAN } from '../_data';

export default function PageUsage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Plan Usage</CardTitle>
        <CardDescription>Using your current plan {DETAILS_PLAN.name}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between gap-5 pb-2">
          <span>Feature</span>
          <span>Usage</span>
        </div>
        <div className="space-y-1">
          {DATA_PLAN_USAGE_MOCK.features.map(({ feature, limit, type, usage }) => {
            const progress = (usage / limit) * 100;
            return (
              <div
                className="flex gap-5 border-b last:border-b-0 justify-between items-center"
                key={type}
              >
                <div className="flex items-center gap-1">
                  <CircularProgress progress={progress} size={18} strokeWidth={3} />
                  <p className="relative top-1">{feature}</p>
                </div>
                <div className="flex">
                  <p>{limit === Infinity ? 'Unlimited' : `${usage}/${limit}`}</p>
                </div>
              </div>
            );
          })}
          {DATA_PLAN_USAGE_MOCK.no_features.map((feature) => {
            return (
              <div
                className="flex gap-5 border-b last:border-b-0 justify-between items-center opacity-50 text-gray-500"
                key={feature}
              >
                <div className="flex items-center gap-1">
                  <div className="w-[18px] flex justify-center items-center">
                    <Lock className="w-[18px]" />
                  </div>
                  <p className="relative top-1">{feature}</p>
                </div>
                <div className="flex">
                  <p className="text-sm text-gray-400">0</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
