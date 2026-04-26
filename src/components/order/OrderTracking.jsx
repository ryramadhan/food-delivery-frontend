import React from 'react';
import { Check, Clock, Package, Truck, Home } from 'lucide-react';
import { Card, CardContent } from '../ui/Card.jsx';

const steps = [
  { id: 'pending', label: 'Dipesan', icon: Clock },
  { id: 'confirmed', label: 'Dikonfirmasi', icon: Check },
  { id: 'preparing', label: 'Diproses', icon: Package },
  { id: 'out_for_delivery', label: 'Dikirim', icon: Truck },
  { id: 'delivered', label: 'Sampai', icon: Home }
];

export const OrderTracking = ({ status }) => {
  const currentStepIndex = steps.findIndex((s) => s.id === status);
  const activeIndex = currentStepIndex >= 0 ? currentStepIndex : 0;

  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="mb-4 font-medium text-white">Status Pesanan</h3>
        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-0 top-5 w-full">
            <div className="h-0.5 bg-[#2a2a2a]" />
            <div
              className="h-0.5 bg-white transition-all duration-500"
              style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="relative flex justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= activeIndex;
              const isCurrent = index === activeIndex;

              return (
                <div key={step.id} className="flex flex-col items-center gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition ${
                      isActive
                        ? 'border-white bg-[#1a1a1a] text-white'
                        : 'border-[#2a2a2a] bg-[#0a0a0a] text-[#6b6b6b]'
                    } ${isCurrent ? 'ring-2 ring-white/30 shadow-sm' : ''}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      isActive ? 'text-white' : 'text-[#6b6b6b]'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
