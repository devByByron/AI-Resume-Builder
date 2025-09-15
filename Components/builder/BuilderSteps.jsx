import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function BuilderSteps({ steps, currentStep, onStepClick }) {
  return (
    <div className="flex justify-center mb-16">
      <div className="w-full max-w-5xl">
        <div className="flex items-start overflow-x-auto pb-4 px-4 no-scrollbar">
          {steps.map((step, index) => (
            <div key={index} className="flex items-start shrink-0">
              <motion.div
                className={`flex flex-col items-center text-center w-28 group ${
                  index < currentStep ? 'cursor-pointer' : 'cursor-default'
                } ${
                  index <= currentStep ? '' : 'opacity-60'
                }`}
                onClick={() => index < currentStep ? onStepClick(index) : null}
                whileHover={{ scale: index < currentStep ? 1.05 : 1 }}
                whileTap={{ scale: index < currentStep ? 0.95 : 1 }}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 relative ${
                    index < currentStep
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                      : index === currentStep
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                  }`}
                >
                  {index < currentStep ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                
                <p
                  className={`mt-3 text-xs sm:text-sm font-medium h-10 flex items-center justify-center transition-colors duration-300 ${
                    index <= currentStep
                      ? 'text-gray-900 dark:text-white'
                      : 'text-gray-500'
                  }`}
                >
                  {step.title}
                </p>
              </motion.div>
              
              {index < steps.length - 1 && (
                <div
                  className={`w-8 sm:w-16 h-0.5 transition-all duration-300 mt-6 ${
                    index < currentStep
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}