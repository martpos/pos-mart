import clsx from "clsx";
import * as Icons from "lucide-react";
import { TypeProduct } from "../models";
import { ButtonCreate } from "./button-create";

interface Props {
  types_product: TypeProduct;
  index: number;
  array: TypeProduct[];
}

export function CardTypeProduct(props: Props) {
  const {
    types_product: { icon, color, description, name },
    index: i,
    array: arr,
  } = props;
  const Icon = Icons[icon] as React.ElementType;

  return (
    <div
      className={clsx(
        "flex items-start bg-background justify-between p-5 gap-5 border-x",
        {
          "border-b": i !== arr.length,
          "rounded-b-md": i === arr.length - 1,
          "border-t rounded-t-md": i === 0,
        }
      )}
      key={name}
    >
      <div className="flex md:items-center max-md:flex-col gap-4">
        <span
          className={clsx(
            `w-10 h-10 rounded-md border flex items-center justify-center ${color}`
          )}
        >
          <Icon className={`stroke-1 w-6 h-6`} />
        </span>
        <div>
          <span className="font-medium">{name}</span>
          <p className="text-sm text-neutral-500 max-w-[300px] lg:max-w-[500px]">
            {description}
          </p>
        </div>
      </div>
      <ButtonCreate />
    </div>
  );
}
