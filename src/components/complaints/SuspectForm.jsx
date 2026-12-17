import { Info } from 'lucide-react';
import './SuspectForm.css';

export default function SuspectForm({ data, onChange }) {
  const handleField = (field) => (event) => {
    onChange({ ...data, [field]: event.target.value });
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">
          Step 5: Suspected / User-Reported Details (Optional)
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Provide only details directly observed in messages, receipts, or suspicious URLs.
        </p>
      </div>

      <div className="ug-suspect-note">
        <Info className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-slate-300">
          All fields below are recorded strictly as <strong>user-reported / suspected</strong>{' '}
          identifiers for investigation by authorities. Leave any unknown fields blank.
        </p>
      </div>

      <div className="ug-suspect-grid">
        <div>
          <label htmlFor="sus-name" className="ug-label">
            Suspected Name / Alias
          </label>
          <input
            id="sus-name"
            type="text"
            className="ug-input"
            value={data.suspectedName}
            onChange={handleField('suspectedName')}
            placeholder="Name or alias used by sender"
          />
        </div>

        <div>
          <label htmlFor="sus-phone" className="ug-label">
            Suspected Phone Number
          </label>
          <input
            id="sus-phone"
            type="text"
            className="ug-input font-mono"
            value={data.phone}
            onChange={handleField('phone')}
            placeholder="Caller or WhatsApp number"
          />
        </div>

        <div>
          <label htmlFor="sus-email" className="ug-label">
            Suspected Email Address
          </label>
          <input
            id="sus-email"
            type="email"
            className="ug-input"
            value={data.email}
            onChange={handleField('email')}
            placeholder="sender@example.com"
          />
        </div>

        <div>
          <label htmlFor="sus-url" className="ug-label">
            Suspicious Website URL
          </label>
          <input
            id="sus-url"
            type="url"
            className="ug-input font-mono"
            value={data.websiteUrl}
            onChange={handleField('websiteUrl')}
            placeholder="https://..."
          />
        </div>

        <div>
          <label htmlFor="sus-social" className="ug-label">
            Suspected Social Media Profile URL
          </label>
          <input
            id="sus-social"
            type="text"
            className="ug-input"
            value={data.socialProfile}
            onChange={handleField('socialProfile')}
            placeholder="Profile link or handle"
          />
        </div>

        <div>
          <label htmlFor="sus-upi" className="ug-label">
            Suspected UPI ID
          </label>
          <input
            id="sus-upi"
            type="text"
            className="ug-input font-mono"
            value={data.upiId}
            onChange={handleField('upiId')}
            placeholder="example@upi"
          />
        </div>

        <div>
          <label htmlFor="sus-bank" className="ug-label">
            Suspected Bank Account / IFSC (if visible)
          </label>
          <input
            id="sus-bank"
            type="text"
            className="ug-input font-mono"
            value={data.bankDetails}
            onChange={handleField('bankDetails')}
            placeholder="Beneficiary details from receipt"
          />
        </div>

        <div>
          <label htmlFor="sus-username" className="ug-label">
            Platform Username / Handle
          </label>
          <input
            id="sus-username"
            type="text"
            className="ug-input"
            value={data.platformUsername}
            onChange={handleField('platformUsername')}
            placeholder="@handle or Telegram username"
          />
        </div>
      </div>
    </div>
  );
}
