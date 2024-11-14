import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChartNoAxesColumn, Check, ExternalLink, X } from 'lucide-react';
import Link from 'next/link';
import { CURRENT_PLAN, DETAILS_PLAN } from './_data';

export default async function PageBilling({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <div className="flex gap-5 justify-between">
            <CardTitle className="capitalize">Plan {CURRENT_PLAN}</CardTitle>
            <div className="flex items-center gap-5">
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
        <CardFooter />
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="capitalize">Details Plan {CURRENT_PLAN}</CardTitle>
          <CardDescription>Details of your current plan</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-1">
            {DETAILS_PLAN.features.map(({ feature, limit }) => {
              return (
                <li
                  className="text-sm capitalize flex items-center text-muted-foreground"
                  key={Math.random()}
                >
                  <Check className="w-4 mr-1 h-4" />{' '}
                  {limit !== Infinity && <strong className="mr-1">{limit}</strong>} {feature}
                </li>
              );
            })}
            {DETAILS_PLAN.no_features.map((feature) => {
              return (
                <li
                  className="text-sm line-through capitalize flex items-center text-muted-foreground/70"
                  key={Math.random()}
                >
                  <X className="w-4 mr-1 h-4" />
                  {feature}
                </li>
              );
            })}
          </ul>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-fit" size="sm">
            <Link href={`/${lang}/plan/usage`}>View Usage</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
