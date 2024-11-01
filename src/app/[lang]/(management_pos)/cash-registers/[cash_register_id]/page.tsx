import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormEditNameBox } from './_components';
import { Button, Checkbox, Input, Label } from '@/components';

export default function page({
  params: { cash_register_id },
}: {
  params: { cash_register_id: string };
}) {
  return (
    <div className="flex-col w-full flex gap-7">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-medium">General</h2>
        <p className="text-sm text-muted-foreground">Information General this box</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Edit Box Name</CardTitle>
          <CardDescription>
            Customize the name of this box for easier identification.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FormEditNameBox name={'Box 1'} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Set Security PIN</CardTitle>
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
          <CardTitle>Cash Register ID</CardTitle>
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
          <CardTitle className="text-red-500">Delete Cash Register</CardTitle>
          <CardDescription>This action is irreversible, continue with caution.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">Delete</Button>
        </CardContent>
      </Card>
    </div>
  );
}
