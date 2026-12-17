import { Check } from 'lucide-react';
import './ComplaintStepper.css';

export default function ComplaintStepper({ steps, currentStep, onStepSelect }) {
  return (
    <nav className="ug-stepper" aria-label="Complaint Preparation Steps">
      <ol className="ug-stepper-list">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          return (
            <li key={step.id} className="ug-stepper-item">
              <button
                type="button"
                onClick={() => onStepSelect(index)}
                className={`ug-stepper-btn ${isActive ? 'ug-stepper-btn--active' : ''} ${
                  isCompleted ? 'ug-stepper-btn--done' : ''
                }`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="ug-stepper-num">
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : index + 1}
                </span>
                <span className="ug-stepper-label">{step.shortLabel}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
