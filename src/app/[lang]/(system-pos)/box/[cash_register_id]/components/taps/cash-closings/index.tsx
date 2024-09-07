import { getCashClosingsByRegister, getOpenCashRegister } from '@/services/cash-closings';
import { CashClosingButtons } from './cash-closing-buttons';

export async function CashClosings({ mid }: { mid: string }) {
  const cashClosings = await getCashClosingsByRegister(mid);
  const checkOpenCashRegister = await getOpenCashRegister(mid);

  console.log(cashClosings, checkOpenCashRegister);

  const isOpen = !checkOpenCashRegister.is_error && checkOpenCashRegister.data.document.is_open;

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Header con botón para abrir/cerrar caja */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Cash Register Management</h1>
        <CashClosingButtons mid={mid} isOpen={isOpen} />
      </div>

      {/* Historial de cierres de caja */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Cash Closings History</h2>
        {cashClosings.data.pagination.total_items === 0 ? (
          <p className="text-gray-500">No cash closings available.</p>
        ) : (
          <ul className="space-y-4">
            {cashClosings.data.pagination.docs.map((closing: any, index: number) => (
              <li key={index} className="p-4 rounded shadow">
                <p className="font-medium">Closing {closing.m_id}</p>
                <p className="">opened at: {closing.opened_at}</p>
                <p className="">closed at: {closing.closed_at ?? 'no closed'}</p>
                <p className="">Total: {closing.money_generated}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
