interface PropsProductCard {
  name: string;
  final_price_plus_iva: number;
  barcode: string;
}

export const ProductCard = ({ name, barcode, final_price_plus_iva }: PropsProductCard) => {
  return (
    <div className="p-4 cursor-pointer dark:bg-card bg-accent overflow-hidden flex items-center gap-3 rounded-md">
      <div className="flex w-full flex-col">
        <p className="w-full text-sm line-clamp-1">{name}</p>
        <p className="text-sm text-muted-foreground line-clamp-1">{barcode}</p>
        <p className="font-semibold line-clamp-1">${final_price_plus_iva}</p>
      </div>
    </div>
  );
};
