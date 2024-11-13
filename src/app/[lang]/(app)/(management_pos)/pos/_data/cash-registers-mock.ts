import { AdapterCashRegister } from '@/adapters';

export const DATA_CASH_REGISTERS_MOCK: AdapterCashRegister[] = [
  {
    mmid: 'CR-001',
    name: 'Main Cash Register',
    inventories: 2,
    created_at: '2024-01-15T09:00:00Z',
    updated_at: '2024-06-01T10:30:00Z',
  },
  {
    mmid: 'CR-002',
    name: 'Secondary Cash Register',
    inventories: 1,
    created_at: '2024-02-20T12:00:00Z',
    updated_at: '2024-06-02T11:45:00Z',
  },
  {
    mmid: 'CR-003',
    name: 'North Branch Cash Register',
    inventories: 2,
    created_at: '2024-03-10T14:15:00Z',
    updated_at: '2024-06-05T16:00:00Z',
  },
  {
    mmid: 'CR-004',
    name: 'South Branch Cash Register',
    inventories: 2,
    created_at: '2024-04-25T08:30:00Z',
    updated_at: '2024-06-10T09:15:00Z',
  },
  {
    mmid: 'CR-005',
    name: 'Special Events Cash Register',
    inventories: 4,
    created_at: '2024-05-15T10:45:00Z',
    updated_at: '2024-06-15T12:30:00Z',
  },
];
