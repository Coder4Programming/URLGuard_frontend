import { ShieldCheck } from 'lucide-react';
import './ComplainantForm.css';

export default function ComplainantForm({ data, onChange }) {
  const handleField = (field) => (event) => {
    onChange({ ...data, [field]: event.target.value });
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">Step 2: Complainant Information</h2>
        <p className="text-sm text-slate-400 mt-1">
          Enter only the basic contact details needed for your complaint draft.
        </p>
      </div>

      <div className="ug-privacy-callout">
        <ShieldCheck className="w-5 h-5 text-[#00D4FF] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-slate-300">
          <strong>Data Minimisation Notice:</strong> Do not enter Aadhaar numbers, PAN cards,
          or government ID scans here. Submit identity proof directly on the official{' '}
          <code className="text-[#00D4FF]">cybercrime.gov.in</code> portal when filing.
        </p>
      </div>

      <div className="ug-form-grid">
        <div>
          <label htmlFor="comp-fullName" className="ug-label">
            Full Name *
          </label>
          <input
            id="comp-fullName"
            type="text"
            className="ug-input"
            value={data.fullName}
            onChange={handleField('fullName')}
            placeholder="e.g. Aarav Sharma"
          />
        </div>

        <div>
          <label htmlFor="comp-phone" className="ug-label">
            Contact Number *
          </label>
          <input
            id="comp-phone"
            type="tel"
            className="ug-input"
            value={data.phone}
            onChange={handleField('phone')}
            placeholder="e.g. +91 9XXXXXXXXX"
          />
        </div>

        <div>
          <label htmlFor="comp-email" className="ug-label">
            Email Address *
          </label>
          <input
            id="comp-email"
            type="email"
            className="ug-input"
            value={data.email}
            onChange={handleField('email')}
            placeholder="name@example.com"
          />
        </div>

        <div>
          <label htmlFor="comp-state" className="ug-label">
            State / Union Territory *
          </label>
          <input
            id="comp-state"
            type="text"
            className="ug-input"
            value={data.state}
            onChange={handleField('state')}
            placeholder="e.g. Madhya Pradesh"
          />
        </div>

        <div>
          <label htmlFor="comp-district" className="ug-label">
            District *
          </label>
          <input
            id="comp-district"
            type="text"
            className="ug-input"
            value={data.district}
            onChange={handleField('district')}
            placeholder="e.g. Bhopal"
          />
        </div>

        <div>
          <label htmlFor="comp-city" className="ug-label">
            City / Town
          </label>
          <input
            id="comp-city"
            type="text"
            className="ug-input"
            value={data.city}
            onChange={handleField('city')}
            placeholder="e.g. Bhopal"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="comp-address" className="ug-label">
            Address (Optional — include only if required for formal letter)
          </label>
          <textarea
            id="comp-address"
            rows={2}
            className="ug-input"
            value={data.address}
            onChange={handleField('address')}
            placeholder="Residential or correspondence address (optional)"
          />
        </div>
      </div>
    </div>
  );
}
