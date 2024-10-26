import { create } from 'zustand';

export enum InvoiceStatus {
  Paid = 'paid',
  Pending = 'pending',
}

export enum PaymentMethod {
  Cash = 'cash',
  CreditCard = 'credit card',
  DebitCard = 'debit card',
  BankTransfer = 'bank transfer',
}

export interface ProductsInvoice {
  name: string;
  imagen_url: string | null;
  price_final: number;
  low_stock_threshold: number;
  initial_price: number;
  barcode: string;
  price_final_plus_iva: number;
  quantity: number;
  avaliable_quantity: number;
  iva: number;
  mmid: string;
}

export function calculateInvoice(
  products: ProductsInvoice[],
  money_received: number,
  invoice_status: InvoiceStatus,
) {
  const total_money = products.reduce(
    (acc, product) => acc + product.price_final_plus_iva * product.quantity,
    0,
  );
  const total_items = products.reduce((acc, product) => acc + product.quantity, 0);
  const change_given = money_received > total_money ? money_received - total_money : 0;

  const roundToTwoDecimals = (value: number) => Math.round(value * 100) / 100;

  const profit = roundToTwoDecimals(
    products.reduce(
      (acc, product) =>
        acc + (product.price_final_plus_iva - product.initial_price) * product.quantity,
      0,
    ),
  );

  const taxes = products.reduce((sum, product) => {
    const productTotal = product.price_final * product.quantity;
    const productTax = productTotal * (product.iva / 100);
    return sum + productTax;
  }, 0);

  const subtotal = products.reduce(
    (sum, product) => sum + product.price_final * product.quantity,
    0,
  );

  let losses = 0;

  if (invoice_status === 'pending' || invoice_status === 'paid') {
    if (profit < 0) {
      losses = -profit;
    }
    if (profit < 0 && money_received - total_money < 0) {
      losses = -profit + total_money - money_received;
    }
    if (money_received - total_money < 0) {
      losses = -profit + total_money - money_received;
    }
  }

  return {
    total_money: roundToTwoDecimals(total_money),
    money_received: roundToTwoDecimals(money_received),
    change_given: roundToTwoDecimals(change_given),
    total_items: total_items,
    profit_plus_taxes: profit < 0 ? 0 : profit,
    losses: roundToTwoDecimals(losses),
    taxes_amount: roundToTwoDecimals(taxes),
    profit: roundToTwoDecimals(profit - taxes),
    subtotal: roundToTwoDecimals(subtotal),
  };
}

const initialState = {
  total_money: 0,
  money_received: 0,
  change_given: 0,
  total_items: 0,
  profit_plus_taxes: 0,
  taxes_amount: 0,
  profit: 0,
  subtotal: 0,
  payment_method: PaymentMethod.Cash,
  invoice_status: InvoiceStatus.Paid,
  products: [] as ProductsInvoice[],
};

type InitialStoreType = typeof initialState;

interface Store extends InitialStoreType {
  setProduct: (newProduct: ProductsInvoice) => void;
  setMoneyReceived: (money_received: number) => void;
  setInvoiceStatus: (status: InvoiceStatus) => void;
  calculateInvoice: () => void;
  removeProduct: (mmid: string) => void;
  decreaseProductQuantity: (mmid: string, amount: number) => void;
  setPaymentMethod: (status: PaymentMethod) => void;
  clearInvoice: () => void;
}

export const usePOSInvoiceStore = create<Store>((set, get) => ({
  ...initialState,
  setProduct: (newProduct: ProductsInvoice) => {
    playBeepSound();
    const { products } = get();
    const existingProductIndex = products.findIndex((product) => product.mmid === newProduct.mmid);
    if (existingProductIndex !== -1) {
      const updatedProducts = [...products];
      updatedProducts[existingProductIndex].quantity += newProduct.quantity;
      set({ products: updatedProducts });
    } else {
      set({ products: [...products, newProduct] });
    }
  },
  removeProduct: (mmid: string) => {
    const { products } = get();
    const updatedProducts = products.filter((product) => product.mmid !== mmid);
    set({ products: updatedProducts });
  },
  decreaseProductQuantity: (mmid: string, amount: number) => {
    const { products } = get();
    const existingProductIndex = products.findIndex((product) => product.mmid === mmid);

    if (existingProductIndex !== -1) {
      const updatedProducts = [...products];
      const newQuantity = updatedProducts[existingProductIndex].quantity - amount;

      if (newQuantity <= 0) {
        updatedProducts.splice(existingProductIndex, 1);
      } else {
        updatedProducts[existingProductIndex].quantity = newQuantity;
      }

      set({ products: updatedProducts });
    }
  },
  clearInvoice: () => {
    const { calculateInvoice } = get();
    set({
      products: [],
      money_received: 0,
      payment_method: PaymentMethod.Cash,
      invoice_status: InvoiceStatus.Paid,
    });
    calculateInvoice();
  },
  setMoneyReceived: (money_received: number) => set({ money_received }),
  setInvoiceStatus: (status: InvoiceStatus) => set({ invoice_status: status }),
  setPaymentMethod: (status: PaymentMethod) => set({ payment_method: status }),
  calculateInvoice: () => {
    const state = get();
    const invoice = calculateInvoice(state.products, state.money_received, state.invoice_status);
    set({ ...invoice });
  },
}));

export const playBeepSound = () => {
  const beep = new Audio('/beep.mp3');
  beep.play();
};
