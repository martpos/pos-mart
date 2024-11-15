import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormEditNameBox, ButtonDeleteCashRegister } from './_components';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

export default async function PageGeneralCashRegister({
  params,
}: {
  params: Promise<{ cash_register_id: string }>;
}) {
  const { cash_register_id } = await params;

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-5 line-clamp-2">Edit Box Name</CardTitle>
          <CardDescription>
            Customize the name of this box for easier identification.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FormEditNameBox />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-5 line-clamp-2">Set Security PIN</CardTitle>
          <CardDescription>
            Enhance cash register security by setting a unique PIN code.{' '}
            <strong>Coming Soon</strong>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Label className="flex items-center gap-1">
            <Checkbox disabled /> <span>Enable PIN Security</span>
          </Label>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg leading-5 line-clamp-2">Cash Register ID</CardTitle>
          <CardDescription>
            Copy the unique ID of this cash register for quick reference.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Input value={cash_register_id} readOnly className="w-full" />
            <Button variant="outline">Copy ID</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-red-500/50 dark:border-red-600/50 dark:bg-red-500/10 bg-red-500/10">
        <CardHeader>
          <CardTitle className="text-red-500 text-lg leading-5 line-clamp-2">
            Delete Cash Register
          </CardTitle>
          <CardDescription>This action is irreversible, continue with caution.</CardDescription>
        </CardHeader>
        <CardContent>
          <ButtonDeleteCashRegister />
        </CardContent>
      </Card>
    </div>
  );
}
