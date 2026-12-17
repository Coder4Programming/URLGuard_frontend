import './IncidentForm.css';

export default function IncidentForm({ data, onChange }) {
  const handleField = (field) => (event) => {
    const value =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    onChange({ ...data, [field]: value });
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">Step 3: Incident Details</h2>
        <p className="text-sm text-slate-400 mt-1">
          Record factual dates, platforms, and what occurred in chronological order.
        </p>
      </div>

      <div className="ug-incident-grid">
        <div>
          <label htmlFor="inc-date" className="ug-label">
            Incident Date *
          </label>
          <input
            id="inc-date"
            type="date"
            className="ug-input"
            value={data.incidentDate}
            onChange={handleField('incidentDate')}
          />
        </div>

        <div>
          <label htmlFor="inc-time" className="ug-label">
            Approximate Time
          </label>
          <input
            id="inc-time"
            type="time"
            className="ug-input"
            value={data.incidentTime}
            onChange={handleField('incidentTime')}
          />
        </div>

        <div>
          <label htmlFor="inc-platform" className="ug-label">
            Platform / Channel Involved *
          </label>
          <input
            id="inc-platform"
            type="text"
            className="ug-input"
            value={data.platform}
            onChange={handleField('platform')}
            placeholder="e.g. WhatsApp, SMS link, UPI app, Website, Email"
          />
        </div>

        <div>
          <label htmlFor="inc-location" className="ug-label">
            Incident Location (if applicable)
          </label>
          <input
            id="inc-location"
            type="text"
            className="ug-input"
            value={data.location}
            onChange={handleField('location')}
            placeholder="e.g. City or Online / Remote"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="inc-description" className="ug-label">
            Detailed Incident Description (English, Hindi, or Hinglish) *
          </label>
          <textarea
            id="inc-description"
            rows={4}
            className="ug-input"
            value={data.description}
            onChange={handleField('description')}
            placeholder="Describe exactly what happened, how contact was initiated, and what actions took place."
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="inc-sequence" className="ug-label">
            Sequence of Events (Step-by-step timeline)
          </label>
          <textarea
            id="inc-sequence"
            rows={3}
            className="ug-input"
            value={data.sequenceOfEvents}
            onChange={handleField('sequenceOfEvents')}
            placeholder="1. Received SMS/link... 2. Clicked or interacted... 3. Noticed unauthorized activity..."
          />
        </div>

        <div className="ug-toggle-card">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(data.isOngoing)}
              onChange={handleField('isOngoing')}
              className="accent-[#00D4FF] w-4 h-4"
            />
            <span className="text-sm text-slate-200">
              Incident is still ongoing (e.g. active harassment, continued unauthorized access)
            </span>
          </label>
        </div>

        <div className="ug-toggle-card">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(data.hasFinancialLoss)}
              onChange={handleField('hasFinancialLoss')}
              className="accent-[#00D4FF] w-4 h-4"
            />
            <span className="text-sm text-slate-200">
              I experienced financial loss or unauthorized monetary transaction
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
