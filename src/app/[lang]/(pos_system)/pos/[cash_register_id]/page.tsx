import { Button, ScrollArea } from '@/components';
import { Tag, Trash2, Plus, Minus } from 'lucide-react';

// Componente para el producto en el invoice

interface PropsInvoiceProducts {
  name: string;
  price: number;
  quantity: number;
}

const InvoiceProduct = ({ name, price, quantity }: PropsInvoiceProducts) => (
  <div className="border-b last:border-b-0 dark:border-muted/50 w-full flex flex-col gap-3 p-2">
    <div className="flex gap-3 w-full items-start">
      <span className="w-[72px] h-[72px] min-w-[72px] flex items-center justify-center border dark:bg-accent bg-border dark:border-muted/50 rounded-md">
        <Tag className="w-4 h-4" />
      </span>
      <div className="flex flex-col">
        <p className="text-sm w-full line-clamp-1">{name}</p>
        <p className="w-full line-clamp-1">${price.toFixed(2)}</p>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="icon" className="h-6 w-6">
              <Minus className="h-3 w-3" />
            </Button>
            <span className="min-w-8 text-center">{quantity}</span>
            <Button variant="secondary" size="icon" className="h-6 w-6">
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
  const products = [
    {
      name: 'T-Shirt asd asd asd asd asd asd as d qwe qwe qwe qwe qwe qwe qwe qwe qwe qwe qwe ewqwwwwwwwwwwwwwwwwwwwwwww',
      price: 10,
      quantity: 1,
    },
    { name: 'Jeans', price: 49.99, quantity: 1000 },
    { name: 'Sneakers', price: 79.99, quantity: 1 },
  ];

  const subtotal = products.reduce((sum, product) => sum + product.price * product.quantity, 0);
  const taxes = subtotal * (19 / 100); // Asumiendo un 10% de impuestos
  const total = subtotal + taxes;

  return (
    <div className="flex h-[calc(100dvh-64px)]">
      {/* Asumiendo que el header tiene 64px de alto */}
      <div className="flex-1 max-md:hidden flex flex-col">
        <h2 className="text-xl font-bold p-4">Products and Barcode</h2>
        <ScrollArea className="flex-1">
          <div className="p-4">
            {/* Contenido de productos y código de barras */}
            <p>Product list goes here</p>
            <p>Barcode scanner interface goes here</p>
            <InvoiceProduct name="asdasdasda asd asd a asd asd " price={123} quantity={123} />
          </div>
        </ScrollArea>
      </div>
      <div className="w-full md:border-l md:w-[450px] md:min-w-[450px] flex flex-col">
        <h2 className="text-xl font-bold p-4 border-b">Sales invoice</h2>
        <ScrollArea className="flex-1 w-full">
          <div className="p-4 w-full">
            {products.map((product, index) => (
              <InvoiceProduct key={index} {...product} />
            ))}
          </div>
        </ScrollArea>
        <div className="border-t p-4">
          <ul className="space-y-2 dark:bg-card bg-accent rounded-md p-3">
            <li className="flex text-sm justify-between items-center">
              <p className="text-muted-foreground">Subtotal</p>
              <span>${subtotal.toFixed(2)}</span>
            </li>
            <li className="flex text-sm justify-between items-center">
              <p className="text-muted-foreground">Taxes</p>
              <span>${taxes.toFixed(2)}</span>
            </li>
            <div className="border-b border-dashed" />
            <li className="flex text-lg font-semibold justify-between items-center">
              <p>Total</p>
              <span>${total.toFixed(2)}</span>
            </li>
          </ul>
          <Button size="lg" className="w-full mt-3">
            To Sell
          </Button>
        </div>
      </div>
    </div>
  );
}
