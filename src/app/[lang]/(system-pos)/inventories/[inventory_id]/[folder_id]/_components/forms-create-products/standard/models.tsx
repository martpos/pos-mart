import { z } from 'zod';

export interface StandardProductType {
  name: string;
  category: string;
  initial_price: number;
  iva: number;
  final_price: number;
  available_quantity: number;
  low_stock_threshold: number;
  barcode: string | undefined;
  description: string | undefined;
  temporary_discount: StandardProductTemporaryDiscount | null;
  main_image: string | null;
  additional_images: string[];
}

export interface StandardProductTemporaryDiscount {
  discount_amount: number;
  expiration_date: Date;
}

export const defaultStandardProduct = {
  name: '',
  category: '',
  initial_price: 0,
  iva: 0,
  final_price: 0,
  available_quantity: 0,
  low_stock_threshold: 0,
  barcode: '',
  description: '',
  temporary_discount: null,
  main_image: null,
  additional_images: [],
};

export const formStandardSchema = z
  .object({
    name: z.string().min(1, { message: 'Name is required' }),
    category: z.string().min(1, { message: 'Category is required' }),
    initial_price: z
      .string()
      .min(1, { message: 'Initial price is required' })
      .transform((val) => (val === '' ? NaN : parseFloat(val)))
      .pipe(z.number().min(0.01, { message: 'Initial price must be greater than zero' })),
    iva: z
      .string()
      .min(1, { message: 'IVA is required' })
      .transform((val) => (val === '' ? NaN : parseFloat(val)))
      .pipe(z.number().min(0, { message: 'IVA must be at least 0%' }).max(100, { message: 'IVA cannot exceed 100%' })),
    final_price: z
      .string()
      .min(1, { message: 'Final price is required' })
      .transform((val) => (val === '' ? NaN : parseFloat(val)))
      .pipe(z.number().min(0.01, { message: 'Final price is required and must be greater than zero' })),
    available_quantity: z
      .string()
      .min(1, { message: 'Available quantity is required' })
      .transform((val) => (val === '' ? NaN : parseInt(val, 10)))
      .pipe(z.number().min(1, { message: 'Available quantity must be at least 1' })),
    low_stock_threshold: z
      .string()
      .min(1, { message: 'Low stock threshold is required' })
      .transform((val) => (val === '' ? NaN : parseInt(val, 10)))
      .pipe(z.number().min(0, { message: 'Low stock threshold cannot be negative' })),
    barcode: z.string().optional(),
    description: z.string().optional(),
    discount_amount: z
      .string()
      .min(1, { message: 'Discount amount is required' })
      .transform((val) => (val === '' ? NaN : parseFloat(val)))
      .pipe(z.number().min(0, { message: 'Discount amount must be a positive value' }))
      .optional(),
  })
  .refine((data) => data.final_price >= data.initial_price, {
    message: 'Final price must be greater than or equal to the initial price',
    path: ['final_price'], // Specify the path to the field where the error should be reported
  });
