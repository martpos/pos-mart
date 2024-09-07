import { Form, Render } from '@/components';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { useBasicProductActions, useBasicProductsFolder } from '@/hooks';
import { BasicProduct, cn } from '@/models';
import { Tag } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';

interface Props extends cn, BasicProduct {}

export function ModalEditBasicProduct({
  children,
  name,
  picture,
  price,
  folder_id,
  inventory_id,
  uuid: product_id,
}: Props) {
  const { uploadImageUpdate, imageSrcUpdate, removeImageUpdate, updateBasicProduct } = useBasicProductActions();
  const { refreshDataBasicProducts } = useBasicProductsFolder();
  const refBtnClosed = useRef<HTMLButtonElement | null>(null);

  return (
    <Dialog>
      <DialogTrigger onClick={removeImageUpdate} asChild>
        {children}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Basic Product</DialogTitle>
          <DialogDescription onClick={uploadImageUpdate}>
            Change the name, price or photo of the product
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-col gap-2 items-start">
            <Render
              condition={!!picture?.url || !!imageSrcUpdate}
              failed={
                <span
                  className="w-[150px] cursor-pointer border min-w-[150px] h-[150px] flex items-center justify-center bg-muted rounded-xl"
                  onClick={uploadImageUpdate}
                >
                  <Tag className="stroke-1 w-10 h-10" />
                </span>
              }
            >
              {picture?.url && (
                <Image
                  className="min-w-[150px] rounded-md aspect-square cursor-pointer border h-[150px] object-cover object-center"
                  src={imageSrcUpdate ?? picture?.url}
                  alt="product name"
                  height={80}
                  width={80}
                  quality={100}
                  priority
                  onClick={uploadImageUpdate}
                />
              )}
            </Render>
          </div>
          <Form
            button_submit={{ text: 'Save Changes' }}
            fnSubmit={async (data) => {
              await updateBasicProduct(
                {
                  name: data.name,
                  price: data.price,
                  product_id,
                  folder_id,
                  inventory_id,
                  picture_id: picture?.public_id!,
                  picture_url: picture?.url!,
                },
                () => {
                  refreshDataBasicProducts();
                },
              );
              if (refBtnClosed.current) {
                refBtnClosed.current.click();
              }
            }}
            inputs={[
              {
                label: 'Name',
                register: 'name',
                default_message: 'Name of basic product',
                required: true,
                placeholder: 'Short',
                value: name,
                options: {
                  required: {
                    value: true,
                    message: 'Please enter a name',
                  },
                  maxLength: {
                    value: 80,
                    message: 'The maximum number of characters for the name is 80',
                  },
                },
              },
              {
                label: 'Price',
                register: 'price',
                default_message: 'Price of basic product',
                required: true,
                placeholder: '10',
                type: 'number',
                value: price,
                options: {
                  required: {
                    value: true,
                    message: 'Please enter a price',
                  },
                  pattern: {
                    value: /^(?!0$)([1-9]\d*)(\.\d+)?$/,
                    message: 'The product price must be a positive number greater than zero.',
                  },
                },
              },
            ]}
          />
        </div>
        <DialogClose className="hidden" ref={refBtnClosed} />
      </DialogContent>
    </Dialog>
  );
}
