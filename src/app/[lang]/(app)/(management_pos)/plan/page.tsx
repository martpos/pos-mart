import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartNoAxesColumn, ExternalLink } from 'lucide-react';
import Link from 'next/link';
export default function PageBilling() {
  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <div className="flex gap-5 justify-between">
            <CardTitle>Plan Free</CardTitle>
            <div className="flex items-center gap-5">
              <Button className="w-fit" size="sm" variant="outline">
                View Usage
              </Button>
              <Button className="w-fit" size="sm">
                Upgrade to Pro
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center max-md:px-2 justify-center flex-col">
            <span className="flex items-center">
              <ChartNoAxesColumn className="w-4 h-4" />
              Your plan includes a fixed amount of free usage.
            </span>
            <span className="text-center flex gap-1">
              To unlock additional usage, upgrade your plan to Pro.{' '}
              <Link
                className="text-blue-500 flex items-center gap-1 hover:underline underline-offset-2"
                href={''}
              >
                Pricing and Plans
                <ExternalLink className="w-4 h-4 text-blue-500" />
              </Link>
            </span>
          </div>
        </CardContent>
        <CardFooter></CardFooter>
      </Card>
    </div>
  );
}
