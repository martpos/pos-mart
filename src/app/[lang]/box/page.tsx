import { Button, Card, CardHeader, CardTitle, H1, InputSearch, SplitViewLayout } from '@/components';

export default function page() {
  return (
    <SplitViewLayout
      sidebar={
        <div className="flex flex-col gap-5">
          <H1>Cash Registers</H1>
          <div className="flex flex-col gap-2">
            <Card className="shadow-none bg-muted border-none w-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-normal">Cash Registers</CardTitle>
                <span className="font-normal pr-3">0</span>
              </CardHeader>
            </Card>
            <Card className="shadow-none bg-muted border-none w-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-normal">Closures</CardTitle>
                <span className="font-normal pr-3">0</span>
              </CardHeader>
            </Card>
            <Card className="shadow-none bg-muted border-none w-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-sm font-normal">Bills</CardTitle>
                <span className="font-normal pr-3">0</span>
              </CardHeader>
            </Card>
          </div>
        </div>
      }
    >
      <div className="flex gap-3 items-center">
        <InputSearch />
        <Button>Create Cash Register</Button>
      </div>
    </SplitViewLayout>
  );
}
