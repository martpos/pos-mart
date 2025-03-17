import * as yup from 'yup';

export const createProductStandardYupSchema = yup.object().shape({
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
    .required('Final price is required')
    .test(
      'is-greater-than-initial',
      'Final price must be greater than the initial price',
      function (value) {
        const { initial_price } = this.parent;
        return value >= initial_price;
      },
    ),
  available_quantity: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .min(1, 'Available quantity must be at least 1')
    .required('Available quantity is required'),
  low_stock_threshold: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .min(5, 'Low stock has to be greater than 5')
    .required('Low stock is required'),
  barcode: yup.string().required('Barcode is required').max(215, 'Barcode must be 215 characters'),
  description: yup.string().optional().max(180, 'Description must be 180 characters'),
  discount_amount: yup
    .number()
    .transform((value) => (isNaN(value) ? 0 : value))
    .positive('Discount amount must be greater than 0')
    .when('$hasDiscount', (hasDiscount, schema) => {
      return hasDiscount
        ? schema.required('Discount amount is required when discount is applied')
        : schema.optional();
    }),
});
