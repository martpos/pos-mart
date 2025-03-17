import { LanguageChanger } from '@/components';
import { ThemeChanger } from '@/components/theme-changer';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import initTranslations from '@/i18n';
import { User } from 'lucide-react';

const namespaces = ['settings'];

export default async function PageSettings({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const { t } = await initTranslations(lang, namespaces);

  return (
    <div>
      <header className="flex max-sm:flex-col gap-5 justify-between w-full py-8">
        <div>
          <h1>{t('header.title')}</h1>
          <p>{t('header.subtitle')}</p>
        </div>
      </header>
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>{t('cards.authenticate.title')}</CardTitle>
            <CardDescription>{t('cards.authenticate.description')}</CardDescription>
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
            <CardTitle>{t('cards.language.title')}</CardTitle>
            <CardDescription>{t('cards.language.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <LanguageChanger />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t('cards.theme.title')}</CardTitle>
            <CardDescription>{t('cards.theme.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <ThemeChanger />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t('cards.logout.title')}</CardTitle>
            <CardDescription>{t('cards.logout.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>{t('cards.logout.button')}</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
