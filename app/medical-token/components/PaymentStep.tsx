"use client";

import React, { useState } from "react";
import { BANK_ACCOUNTS, PAYMENT_METHODS } from "../constants";
import StylishSelect from "./StylishSelect";

interface PaymentStepProps {
  selectedBankId: "bah" | "ubl";
  setSelectedBankId: (id: "bah" | "ubl") => void;
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  paymentSlip: File | null;
  onSlipChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  termsAccepted: boolean;
  setTermsAccepted: (accepted: boolean) => void;
}

export default function PaymentStep({
  selectedBankId,
  setSelectedBankId,
  paymentMethod,
  setPaymentMethod,
  paymentSlip,
  onSlipChange,
  termsAccepted,
  setTermsAccepted,
}: PaymentStepProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const activeBank =
    BANK_ACCOUNTS.find((b) => b.id === selectedBankId) || BANK_ACCOUNTS[0];

  const handleCopy = (label: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(label);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B63E5] flex items-center justify-center">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="14" x="2" y="5" rx="2" />
            <line x1="2" x2="22" y1="10" y2="10" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-extrabold text-[#0F2942]">Payment information</h3>
          <p className="text-xs text-slate-500">
            Complete the fee payment and attach your deposit receipt
          </p>
        </div>
      </div>

      {/* Medical Token Fee Box */}
      <div className="rounded-2xl bg-linear-to-r from-[#F4F9FF] to-[#EBF4FF] border border-blue-200/80 p-4 sm:p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-[#0B63E5] text-white flex items-center justify-center shrink-0 shadow-sm">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect width="20" height="12" x="2" y="6" rx="2" />
              <circle cx="12" cy="12" r="2" />
              <path d="M6 12h.01M18 12h.01" />
            </svg>
          </div>
          <div>
            <div className="text-sm sm:text-base font-extrabold text-[#0F2942]">
              Medical Token Fee
            </div>
            <div className="text-xs text-slate-500">
              Pay the full amount through either account below and attach the receipt.
            </div>
          </div>
        </div>
        <div className="text-lg sm:text-2xl font-black text-[#0B63E5] shrink-0">PKR 4,000</div>
      </div>

      <p className="text-xs sm:text-sm text-slate-600">
        Scan a payment QR or transfer to one of the Airfare Masters bank accounts below.
      </p>

      {/* Bank Switcher */}
      <div className="rounded-2xl bg-[#F8FBFF] border border-blue-100 p-4">
        <div className="text-xs font-extrabold text-[#0F2942] mb-2">
          Choose bank for payment
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BANK_ACCOUNTS.map((bank) => {
            const active = bank.id === selectedBankId;
            return (
              <button
                key={bank.id}
                type="button"
                onClick={() => setSelectedBankId(bank.id)}
                className={`px-4 py-3 rounded-xl border text-left text-sm font-bold flex items-center justify-between transition cursor-pointer ${
                  active
                    ? "bg-[#0B63E5] text-white border-[#0B63E5] shadow-sm"
                    : "bg-white text-[#0F2942] border-slate-200 hover:border-blue-300"
                }`}
              >
                <span>{bank.bankName}</span>
                {active && <span className="text-xs">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Bank Account Details + Public QR Image */}
      <div className="rounded-2xl border border-blue-100 bg-white p-5 sm:p-6 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
            <div
              className="w-11 h-11 rounded-xl text-white font-black text-xs flex items-center justify-center shrink-0"
              style={{ backgroundColor: activeBank.accentColor }}
            >
              {activeBank.shortCode}
            </div>
            <div>
              <div className="font-extrabold text-[#0F2942] text-base">{activeBank.bankName}</div>
              <div className="text-xs font-bold text-[#0B63E5]">Transfer PKR 4,000</div>
            </div>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs sm:text-sm">
            <span className="text-slate-400 font-medium w-28 shrink-0">Account Name</span>
            <span className="font-mono font-bold text-[#0F2942] flex-1">
              {activeBank.accountName}
            </span>
            <button
              type="button"
              onClick={() => handleCopy("name", activeBank.accountName)}
              className="text-xs font-bold text-[#0B63E5] hover:underline ml-2 cursor-pointer"
            >
              {copiedField === "name" ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs sm:text-sm">
            <span className="text-slate-400 font-medium w-28 shrink-0">Account No.</span>
            <span className="font-mono font-bold text-[#0F2942] flex-1">
              {activeBank.accountNo}
            </span>
            <button
              type="button"
              onClick={() => handleCopy("acc", activeBank.accountNo)}
              className="text-xs font-bold text-[#0B63E5] hover:underline ml-2 cursor-pointer"
            >
              {copiedField === "acc" ? "Copied" : "Copy"}
            </button>
          </div>

          {activeBank.branchCode && (
            <div className="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs sm:text-sm">
              <span className="text-slate-400 font-medium w-28 shrink-0">Branch Code</span>
              <span className="font-mono font-bold text-[#0F2942] flex-1">
                {activeBank.branchCode}
              </span>
              <button
                type="button"
                onClick={() => handleCopy("branch", activeBank.branchCode!)}
                className="text-xs font-bold text-[#0B63E5] hover:underline ml-2 cursor-pointer"
              >
                {copiedField === "branch" ? "Copied" : "Copy"}
              </button>
            </div>
          )}

          <div className="flex items-center justify-between py-1.5 text-xs sm:text-sm">
            <span className="text-slate-400 font-medium w-28 shrink-0">IBAN</span>
            <span className="font-mono font-bold text-[#0F2942] flex-1 break-all">
              {activeBank.iban}
            </span>
            <button
              type="button"
              onClick={() => handleCopy("iban", activeBank.iban)}
              className="text-xs font-bold text-[#0B63E5] hover:underline ml-2 shrink-0 cursor-pointer"
            >
              {copiedField === "iban" ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        {/* QR Code Image from /public */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-[#FAFBFD] p-4">
          <img
            src={activeBank.qrImage}
            alt={`${activeBank.bankName} Payment QR`}
            className="w-36 h-36 object-contain rounded-xl bg-white p-1.5 border border-slate-100"
          />
          <span className="mt-2.5 text-[11px] font-semibold text-slate-500 text-center">
            Scan with your banking app to pay
          </span>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 flex items-center gap-2.5">
        <span className="text-amber-600 font-bold">⚠</span>
        <span>
          Before confirming payment, verify that the recipient name is{" "}
          <strong>Airfare Masters</strong>. Keep the receipt and attach it below.
        </span>
      </div>

      {/* Payment Method & Slip Upload */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        <StylishSelect
          label="Payment Method"
          required
          placeholder="Select payment method"
          value={paymentMethod}
          onChange={setPaymentMethod}
          options={PAYMENT_METHODS.map((pm) => ({ label: pm, value: pm }))}
        />

        <div className="rounded-xl border border-dashed border-slate-300 bg-[#FAFBFD] p-4">
          <label className="block text-xs font-bold text-[#0F2942] mb-2">
            Payment Slip Attachment <span className="text-rose-500">*</span>
          </label>
          <div className="flex items-center gap-3 border border-slate-200 bg-white rounded-xl p-2">
            <label className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-[#0F2942] hover:text-[#0B63E5] text-xs font-bold transition cursor-pointer shrink-0">
              Choose File
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={onSlipChange}
                className="hidden"
              />
            </label>
            <span className="text-xs text-slate-500 truncate">
              {paymentSlip ? paymentSlip.name : "No file chosen"}
            </span>
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400">
            Upload a clear payment screenshot or PDF up to 5 MB.
          </p>
        </div>
      </div>

      {/* Terms & Conditions */}
      <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-[#FAFBFD] cursor-pointer select-none">
        <input
          type="checkbox"
          checked={termsAccepted}
          onChange={(e) => setTermsAccepted(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#0B63E5] focus:ring-[#0B63E5]"
        />
        <span className="text-xs font-semibold text-[#0F2942]">
          <span className="text-[#0B63E5] font-bold">Terms &amp; Conditions:</span> I confirm that
          all information is complete, accurate, and matches the attached passport.
        </span>
      </label>
    </div>
  );
}