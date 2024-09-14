import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import clsx from 'clsx';
import { Check, X } from 'lucide-react';

interface PricingCardProps {
  title?: string;
  price?: string;
  description?: string;
  features?: string[];
  nonFeatures?: string[];
  ctaText?: string;
  popular?: boolean;
  type?: 'month' | 'yearly';
}

export function PricingCard({
  title = 'Pro',
  price = '$20',
  description = 'Ideal for professionals and growing teams',
  features = ['Unlimited projects', 'Advanced analytics', 'Priority support'],
  nonFeatures = ['Custom domains', 'Enterprise SSO'],
  ctaText = 'Upgrade to Pro',
  popular = false,
  type = 'month',
}: PricingCardProps) {
  return (
    <Card
      className={clsx(`w-[310px] flex flex-col justify-between rounded-xl dark:bg-background/70 bg-background/70`, {
        'border-primary/70 dark:bg-card bg-accent': popular,
      })}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        <CardDescription>
          <span className="text-3xl font-bold">{price}</span> / {type}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-10">{description}</p>
        <ul className="space-y-2 pb-10">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <Check className="mr-2 h-4 w-4 text-primary" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
          {nonFeatures.map((nonFeature, index) => (
            <li key={index} className="flex items-center text-muted-foreground">
              <X className="mr-2 h-4 w-4" />
              <span className="text-sm">{nonFeature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button variant={popular ? 'default' : 'outline'} className="w-full">
          {ctaText}
        </Button>
      </CardFooter>
    </Card>
  );
}
