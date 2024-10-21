import { Button, InputSearch, ScrollArea } from '@/components';
import { Minus, Plus, Printer, ScanBarcode, ShoppingCart, Tag, Trash, Trash2 } from 'lucide-react';
import { InvoiceForm } from './_components';
import { ProductsHeader } from './_components/products-header';

// Componente para el producto en el invoice

const products = [
  {
    name: 'Tech Widget',
    price: 10.99,
    barcode: '1234567890123',
  },
  {
    name: 'Gizmo Pro',
    price: 5.49,
    barcode: '2345678901234',
  },
  {
    name: 'Quantum Gadget',
    price: 15.99,
    barcode: '3456789012345',
  },
  {
    name: 'Nano Device',
    price: 8.99,
    barcode: '4567890123456',
  },
  {
    name: 'Smart Gear',
    price: 12.49,
    barcode: '5678901234567',
  },
  {
    name: 'Fusion Pad',
    price: 6.99,
    barcode: '6789012345678',
  },
  {
    name: 'Mega Drive',
    price: 18.99,
    barcode: '7890123456789',
  },
  {
    name: 'Hyper Tool',
    price: 9.49,
    barcode: '8901234567890',
  },
  {
    name: 'Ultra Connector',
    price: 14.99,
    barcode: '9012345678901',
  },
  {
    name: 'Flex Charger',
    price: 7.99,
    barcode: '0123456789012',
  },
  {
    name: 'Power Hub',
    price: 11.49,
    barcode: '1234567890124',
  },
  {
    name: 'Stream Box',
    price: 17.99,
    barcode: '2345678901235',
  },
  {
    name: 'Control Stick',
    price: 13.99,
    barcode: '3456789012346',
  },
  {
    name: 'Bolt Switch',
    price: 19.49,
    barcode: '4567890123457',
  },
  {
    name: 'Speed Module',
    price: 20.99,
    barcode: '5678901234568',
  },
  {
    name: 'Wave Sensor',
    price: 22.49,
    barcode: '6789012345679',
  },
  {
    name: 'Sonic Router',
    price: 23.99,
    barcode: '7890123456780',
  },
  {
    name: 'Volt Transmitter',
    price: 24.99,
    barcode: '8901234567891',
  },
  {
    name: 'Data Booster',
    price: 25.49,
    barcode: '9012345678902',
  },
  {
    name: 'Energy Shield',
    price: 26.99,
    barcode: '0123456789013',
  },
];

const productsinvoice = [
  {
    name: 'Smart Gear',
    price: 12.49,
    quantity: 2,
  },
  {
    name: 'Fusion Pad',
    price: 6.99,
    quantity: 1,
  },
  {
    name: 'Mega Drive',
    price: 18.99,
    quantity: 5,
  },
  {
    name: 'Hyper Tool',
    price: 9.49,
    quantity: 1,
  },
  {
    name: 'Data Booster',
    price: 25.49,
    quantity: 1,
  },
  {
    name: 'Energy Shield',
    price: 26.99,
    quantity: 1,
  },
];

interface PropsProductCard {
  name: string;
  price: number;
  barcode: string;
  image_url?: string | null;
}

const ProductCard = ({ name, barcode, price }: PropsProductCard) => {
  return (
    <div className="p-4 cursor-pointer dark:bg-card bg-accent overflow-hidden flex items-center gap-3 rounded-md">
      {/* <span className="w-[65px] min-w-[65px] h-[65px] overflow-hidden flex items-center justify-center rounded-md">
        <Tag className="w-5 h-5" />
      </span> */}
      <div className="flex w-full flex-col">
        <p className="w-full text-sm line-clamp-1">{name}</p>
        <p className="text-sm text-muted-foreground line-clamp-1">{barcode}</p>
        <p className="font-semibold line-clamp-1">${price}</p>
      </div>
    </div>
  );
};

interface PropsInvoiceProducts {
  name: string;
  price: number;
  quantity: number;
}

const InvoiceProduct = ({ name, price, quantity }: PropsInvoiceProducts) => (
  <div className="py-2 dark:border-muted/50 w-full flex flex-col gap-3">
    <div className="flex gap-3 w-full items-start">
      <span className="w-[72px] h-[72px] min-w-[72px] flex items-center justify-center bg-accent dark:bg-card rounded-md">
        <Tag className="w-4 h-4" />
      </span>
      <div className="flex w-full flex-col">
        <p className="text-sm w-full line-clamp-1">{name}</p>
        <p className="w-full text-sm line-clamp-1">${price.toFixed(2)}</p>
        <div className="flex items-center gap-3">
          <div className="flex min-w-8 items-center gap-2">
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <Minus className="h-3 w-3" />
            </Button>
            <span className="min-w-4 w-8 text-center">{quantity}</span>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Trash2 className="h-4 w-4 text-red-500 hover:text-red-500" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default function Page() {
  const subtotal = productsinvoice.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );
  const taxes = subtotal * (19 / 100); // Asumiendo un 10% de impuestos
  const total = subtotal + taxes;

  return (
    <>
      <div className="flex h-[calc(100dvh-110px)] md:pl-[24px]">
        {/* Asumiendo que el header tiene 64px de alto */}
        <div className="flex-1 max-md:hidden flex flex-col gap-4 pt-4 md:pr-4">
          <ProductsHeader />
          <div>
            <InputSearch
              className="ring-0 ring-ring/0 outline-none"
              icon="ScanBarcode"
              placeholder="Search or scan a product"
              autoFocus
              focusStyles={false}
            />
          </div>
          <ScrollArea className="flex-1">
            <div className="w-full grid gap-4 pb-4 max-[1150px]:grid-cols-1 max-[1250px]:grid-cols-2 grid-cols-3">
              {products.map((product, i) => {
                return <ProductCard key={i} {...product} />;
              })}
            </div>
          </ScrollArea>
        </div>
        <div className="w-full md:border-l dark:border-muted/80 md:w-[450px] md:min-w-[450px] flex flex-col">
          <div className="flex justify-between gap-3 p-4 border-b items-center w-full">
            <h2 className="text-xl font-semibold">Sales invoice</h2>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="">
                <Printer className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <ScanBarcode className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <ScrollArea className="flex-1 w-full">
            <div className="p-4 w-full">
              {productsinvoice.map((product, index) => (
                <InvoiceProduct key={index} {...product} />
              ))}
            </div>
          </ScrollArea>
          <div className="border-t dark:border-muted/80 p-4">
            <ul className="space-y-2 dark:bg-card bg-accent rounded-md p-3">
              <li className="flex text-sm justify-between items-center">
                <p className="text-muted-foreground">Products</p>
                <span>{productsinvoice.length}</span>
              </li>
              <li className="flex text-sm justify-between items-center">
                <p className="text-muted-foreground">Subtotal</p>
                <span>${subtotal.toFixed(2)}</span>
              </li>
              <li className="flex text-sm justify-between items-center">
                <p className="text-muted-foreground">Taxes</p>
                <span>${taxes.toFixed(2)}</span>
              </li>
              <div className="border-b border-dashed" />
              <li className="flex text-xl font-semibold justify-between items-center">
                <p>Total</p>
                <span>${total.toFixed(2)}</span>
              </li>
            </ul>
            <div className="mt-3 flex justify-between gap-3">
              <Button size="icon" variant="destructive" className="min-w-10 w-10 h-10">
                <Trash className="w-4 h-5" />
              </Button>
              <InvoiceForm />
            </div>
          </div>
        </div>
      </div>
      <div className="h-[50px] px-4 md:pl-[24px] flex gap-2 items-center text-sm text-muted-foreground border-t dark:border-muted/80 dark:bg-card bg-accent w-full">
        <ShoppingCart className="w-4 h-4" /> Main Sale
      </div>
    </>
  );
}
