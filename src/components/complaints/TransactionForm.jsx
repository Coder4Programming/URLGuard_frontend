import { ShieldAlert } from 'lucide-react';
import './TransactionForm.css';

export default function TransactionForm({ data, hasFinancialLoss, onChange }) {
  const handleField = (field) => (event) => {
    onChange({ ...data, [field]: event.target.value });
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">Step 4: Financial Transaction Information</h2>
        <p className="text-sm text-slate-400 mt-1">
          {hasFinancialLoss
            ? 'Provide transaction references to help your bank and helpline 1930 trace transfers.'
            : 'Financial loss was not selected in Step 3. You may skip this step or fill details if a monetary attempt occurred.'}
        </p>
      </div>

      <div className="ug-secret-warning" role="alert">
        <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-red-200">
          <strong>Never Enter Sensitive Secrets:</strong> Do NOT enter banking passwords,
          OTPs, ATM PINs, CVV codes, or full card numbers anywhere in this form.
        </p>
      </div>

      <div className="ug-transaction-grid">
        <div>
          <label htmlFor="tx-bank" className="ug-label">
            Bank or Payment Service
          </label>
          <input
            id="tx-bank"
            type="text"
            className="ug-input"
            value={data.bankOrService}
            onChange={handleField('bankOrService')}
            placeholder="e.g. SBI, HDFC Bank, PhonePe, Google Pay"
          />
        </div>

        <div>
          <label htmlFor="tx-method" className="ug-label">
            Payment Method
          </label>
          <select
            id="tx-method"
            className="ug-input"
            value={data.paymentMethod}
            onChange={handleField('paymentMethod')}
          >
            <option value="">Select method</option>
            <option value="UPI">UPI</option>
            <option value="IMPS / NEFT / RTGS">IMPS / NEFT / RTGS</option>
            <option value="Debit / Credit Card">Debit / Credit Card</option>
            <option value="Internet Banking">Internet Banking</option>
            <option value="Mobile Wallet">Mobile Wallet</option>
            <option value="AEPS">AEPS</option>
          </select>
        </div>

        <div>
          <label htmlFor="tx-date" className="ug-label">
            Transaction Date
          </label>
          <input
            id="tx-date"
            type="date"
            className="ug-input"
            value={data.transactionDate}
            onChange={handleField('transactionDate')}
          />
        </div>

        <div>
          <label htmlFor="tx-amount" className="ug-label">
            Transaction Amount (INR ₹)
          </label>
          <input
            id="tx-amount"
            type="number"
            min="0"
            className="ug-input"
            value={data.amount}
            onChange={handleField('amount')}
            placeholder="e.g. 15000"
          />
        </div>

        <div>
          <label htmlFor="tx-utr" className="ug-label">
            Transaction Reference / UTR Number
          </label>
          <input
            id="tx-utr"
            type="text"
            className="ug-input font-mono"
            value={data.utrNumber}
            onChange={handleField('utrNumber')}
            placeholder="12-digit UTR or bank reference ID"
          />
        </div>

        <div>
          <label htmlFor="tx-totalLoss" className="ug-label">
            Total Financial Loss (INR ₹)
          </label>
          <input
            id="tx-totalLoss"
            type="number"
            min="0"
            className="ug-input"
            value={data.totalLoss}
            onChange={handleField('totalLoss')}
            placeholder="Total combined loss if multiple debits"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="tx-recipient" className="ug-label">
            Suspected Recipient Details (if shown on statement)
          </label>
          <input
            id="tx-recipient"
            type="text"
            className="ug-input"
            value={data.recipientDetails}
            onChange={handleField('recipientDetails')}
            placeholder="Suspected beneficiary handle, merchant label, or partial account reference"
          />
        </div>
      </div>
    </div>
  );
}
