import React, { useState } from 'react';
import {PAYMENT_METHODS } from '../types/pos';
import type { PaymentMethod } from '../types/pos';

interface Props {
  isOpen: boolean;
  totalAmount: number;
  onClose: () => void;
  onConfirm: (method: PaymentMethod, received: number) => void;
}

const CheckoutModal: React.FC<Props> = ({ isOpen, totalAmount, onClose, onConfirm }) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('Cash');
  const [receivedAmount, setReceivedAmount] = useState<number>(totalAmount);

  if (!isOpen) return null;

  const change = receivedAmount - totalAmount;
  console.log(change)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        
        {/* Left Side: Summary & Methods */}
        <div className="p-8 flex-1 bg-gray-50/50">
          <h2 className="text-2xl font-black text-gray-800 mb-6">ငွေချေမှုပုံစံ</h2>
          
          <div className="grid grid-cols-2 gap-3 mb-8">
            {PAYMENT_METHODS.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedMethod(m.id)}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                  selectedMethod === m.id 
                  ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md' 
                  : 'border-transparent bg-white text-gray-500 hover:bg-gray-100'
                }`}
              >
                <span className="text-2xl">{m.icon}</span>
                <span className="font-bold text-sm">{m.label}</span>
              </button>
            ))}
          </div>

          <div className="space-y-3 bg-white p-6 rounded-3xl border border-gray-100">
            <div className="flex justify-between text-gray-500 italic">
              <span>စုစုပေါင်းကျသင့်ငွေ</span>
              <span>{totalAmount.toLocaleString()} MMK</span>
            </div>
            <div className="flex justify-between text-2xl font-black text-gray-800 border-t pt-3">
              <span>Total</span>
              <span className="text-blue-600">{totalAmount.toLocaleString()} MMK</span>
            </div>
          </div>
        </div>

        {/* Right Side: Cash Calculation */}
        <div className="p-8 flex-1 bg-white border-l border-gray-100 flex flex-col justify-between">
          <div>
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest">လက်ခံရရှိငွေ</label>
            <input 
              type="number"
              className="w-full text-4xl font-black text-gray-800 border-b-4 border-blue-100 outline-none py-2 focus:border-blue-500 transition-colors"
              value={receivedAmount}
              onChange={(e) => setReceivedAmount(Number(e.target.value))}
              autoFocus
            />

            {selectedMethod === 'Cash' && (
              <div className="mt-8 p-6 rounded-3xl bg-green-50 border border-green-100">
                <p className="text-green-600 text-sm font-bold mb-1">ပြန်အမ်းငွေ (Change)</p>
                <p className="text-3xl font-black text-green-700">
                  {change >= 0 ? change.toLocaleString() : 0} MMK
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 mt-8">
            <button 
              disabled={receivedAmount < totalAmount}
              onClick={() => onConfirm(selectedMethod, receivedAmount)}
              className="w-full py-5 bg-blue-600 text-white rounded-xl font-bold text-xl hover:bg-blue-700 shadow-xl shadow-blue-200 disabled:bg-gray-300 disabled:shadow-none transition-all active:scale-95"
            >
              Confirm Order
            </button>
            <button onClick={onClose} className="text-gray-400 font-bold hover:text-gray-600">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;