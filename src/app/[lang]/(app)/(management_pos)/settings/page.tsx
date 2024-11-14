import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { User } from 'lucide-react';
import { LanguageChanger } from '@/components';
import { ThemeChanger } from '@/components/theme-changer';
export default function page() {
  return (
    <div>
      <header className="flex max-sm:flex-col gap-5 justify-between w-full py-8">
        <div>
          <h1>Settings</h1>
          <p>Personalize settings app</p>
        </div>
      </header>
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Authenticate</CardTitle>
            <CardDescription>You are logged in with your mart account</CardDescription>
          </CardHeader>
          <CardContent>
            <Alert>
              <User className="h-4 w-4" />
              <AlertTitle>Jefferson Lopez</AlertTitle>
              <AlertDescription>jefferson@mart.lat</AlertDescription>
            </Alert>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Language</CardTitle>
            <CardDescription>Change the language of the app</CardDescription>
          </CardHeader>
          <CardContent>
            <LanguageChanger />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Theme preferences</CardTitle>
            <CardDescription>Change the theme of the app</CardDescription>
          </CardHeader>
          <CardContent>
            <ThemeChanger />
          </CardContent>
        </Card>
        <Button>Log out</Button>
      </div>
    </div>
  );
}
