import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function PageMyBusiness() {
  return (
    <div>
      <header className="flex max-sm:flex-col gap-5 justify-between w-full py-8">
        <div>
          <h1>My Business</h1>
          <p>Manage your business</p>
        </div>
      </header>
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Logo</CardTitle>
            <CardDescription>Upload a logo image for your business</CardDescription>
          </CardHeader>
          <CardContent>
            <Input type="file" placeholder="Upload logo" />
          </CardContent>
          <CardFooter>
            <Button size={'sm'} type="submit">
              Save
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Name</CardTitle>
            <CardDescription>Enter the official name of your business</CardDescription>
          </CardHeader>
          <CardContent>
            <Input defaultValue={'Mart POS'} placeholder="Enter name" />
          </CardContent>
          <CardFooter>
            <Button size={'sm'} type="submit">
              Save
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Email</CardTitle>
            <CardDescription>Provide a contact email for your business</CardDescription>
          </CardHeader>
          <CardContent>
            <Input placeholder="Enter contact email" />
          </CardContent>
          <CardFooter>
            <Button size={'sm'} type="submit">
              Save
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
