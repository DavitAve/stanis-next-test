"use html";
"use client";

import React from "react";
import { PaymentMethod } from "@/types/tile";

interface PaymentSelectorProps {
  currentMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
}

const methods: PaymentMethod[] = [
  "credit_card",
  "paypal",
  "apple_pay",
  "bank_transfer",
];

export const PaymentSelector: React.FC<PaymentSelectorProps> = ({
  currentMethod,
  onMethodChange,
}) => {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-wider text-graphite mb-3 border-b border-graphite/30 pb-1">
        Select Payment Method:
      </h3>

      <div className="grid grid-cols-2 gap-2 text-[10px] uppercase font-bold mb-4">
        {methods.map((method) => (
          <label
            key={method}
            className={`border-3 p-2 flex items-center gap-2 cursor-pointer transition-all select-none rounded-sm ${
              currentMethod === method
                ? "border-denim bg-white ring-2 ring-denim/10"
                : "border-graphite bg-sand/50 hover:bg-sand"
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              checked={currentMethod === method}
              onChange={() => onMethodChange(method)}
              className="accent-denim cursor-pointer"
            />
            <span>{method.replace("_", " ")}</span>
          </label>
        ))}
      </div>

      <div className="bg-sand border-3 border-graphite p-3 text-[11px] font-bold uppercase rounded-sm min-h-22.5 flex flex-col justify-center">
        {currentMethod === "credit_card" && (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[9px] text-graphite/60">
              <span>Card Number</span>
              <span className="tracking-widest">VISA / MC</span>
            </div>
            <input
              type="text"
              placeholder="1234 4566 7723 8990"
              disabled
              className="w-full bg-clay/40 border border-graphite/40 p-1 font-mono text-center cursor-not-allowed text-xs"
            />
          </div>
        )}
        {currentMethod === "paypal" && (
          <p className="text-center text-graphite/70 text-[10px] py-2">
            Proceeding will redirect to Secure PayPal Gateway.
          </p>
        )}
        {currentMethod === "apple_pay" && (
          <div className="flex justify-center py-1">
            <div className="bg-black text-white px-4 py-1.5 rounded text-xs tracking-wider font-sans font-medium pointer-events-none">
              Pay
            </div>
          </div>
        )}
        {currentMethod === "bank_transfer" && (
          <p className="text-center text-[9px] text-gray-600 leading-tight">
            IBAN: AM74 0120 0345 6789 0001
            <br />
            BIC: REGOAM22XXX
          </p>
        )}
      </div>
    </div>
  );
};
