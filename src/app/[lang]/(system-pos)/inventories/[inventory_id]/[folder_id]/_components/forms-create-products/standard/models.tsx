import * as yup from 'yup';

export interface StandardProductType {
  name?: string;
  category?: string;
  initial_price?: number;
  iva?: number;
  final_price?: number;
  available_quantity?: number;
  low_stock_threshold?: number;
  barcode?: string;
  description?: string;
  temporary_discount?: StandardProductTemporaryDiscount | null;
  main_image?: string | null;
  additional_images?: string[];
}

export interface StandardProductTemporaryDiscount {
  discount_amount: number | undefined;
  expiration_date: Date;
}

export const defaultStandardProduct: StandardProductType = {};

export const formStandardSchema = yup
  .object()
  .shape({
    name: yup.string().required('Name is required'),
    category: yup.string().optional(),
    initial_price: yup
      .number()
      .transform((value) => (isNaN(value) ? 0 : value))
      .min(0.01, 'Initial price must be greater than zero')
      .required('Initial price is required'),
    iva: yup
      .number()
      .transform((value) => (isNaN(value) ? 0 : value))
      .min(0, 'IVA must be at least 0%')
      .max(100, 'IVA cannot exceed 100%'),
    final_price: yup
      .number()
      .transform((value) => (isNaN(value) ? 0 : value))
      .min(0.01, 'Final price must be greater than zero')
      .required('Final price is required'),
    available_quantity: yup
      .number()
      .transform((value) => (isNaN(value) ? 0 : value))
      .min(1, 'Available quantity must be at least 1'),
    low_stock_threshold: yup
      .number()
      .transform((value) => (isNaN(value) ? 0 : value))
      .min(0, 'Low stock threshold cannot be negative'),
    barcode: yup.string().optional(),
    description: yup.string().optional(),
    discount_amount: yup
      .number()
      .transform((value) => (isNaN(value) ? 0 : value))
      .min(0, 'Discount amount must be a positive value')
      .optional(),
  })
  .test('final_price-check', 'Final price must be greater than or equal to the initial price', function (value) {
    const { final_price, initial_price } = value;

    if (final_price === undefined || initial_price === undefined) {
      return true;
    }

    return final_price >= initial_price;
  });
