import { Badge } from '@/components/ui/badge';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HeaderFolder } from './_components';
import { MiddlewareFolder } from './_components/middleware-folder';

export default function LayoutFolderID({ children }: { children: React.ReactNode }) {
  return (
    <MiddlewareFolder>
      <div className="space-y-3 w-full">
        <HeaderFolder />
        <div className="grid md:grid-cols-3 gap-3 md:gap-5 w-full">
          <Card className="w-full">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm font-medium leading-5 line-clamp-2">
                Products Standards
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
          <Card className="w-full">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm flex justify-between font-medium leading-5 line-clamp-2">
                Products Bulk <Badge variant="secondary">Soon</Badge>
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
          <Card className="w-full">
            <CardHeader className="p-3 space-y-0">
              <CardTitle className="text-sm font-medium leading-5 line-clamp-2">
                Products Box Unit <Badge variant="secondary">Soon</Badge>
              </CardTitle>
              <CardDescription className="font-medium">0</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {children}
      </div>
    </MiddlewareFolder>
  );
}
