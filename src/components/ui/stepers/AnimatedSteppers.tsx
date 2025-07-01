import React, { useState } from 'react';

const AnimatedSteppers = () => {
  const [activeStep, setActiveStep] = useState(1);
  const steps = [1, 2, 3, 4];

  const handleStepClick = (step) => {
    setActiveStep(step);
  };

  return (
    <div className="p-8 space-y-12 bg-gray-100 min-h-screen">
    
      {/* Stepper 6: Line Connector */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">6. Line Connector</h2>
        <div className="flex items-center space-x-2">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full cursor-pointer transition-all duration-300 ${
                  activeStep >= step ? 'bg-teal-500 text-white' : 'bg-gray-300 text-gray-600'
                }`}
                onClick={() => handleStepClick(step)}
              >
                {step}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-1 w-12 transition-all duration-300 ${
                    activeStep > step ? 'bg-teal-500' : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>



    </div>
  );
};

export default AnimatedSteppers;