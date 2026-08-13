import { useState } from 'react';
import { Check } from 'lucide-react';
import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';

function Pricing() {
  const [annual, setAnnual] = useState(false);
  const plans = [
    { name: 'Free', price: annual ? '$0' : '$0', features: ['Up to 500 contacts', 'Basic templates', 'Email support'] },
    { name: 'Starter', price: annual ? '$19' : '$29', features: ['Up to 5k contacts', 'Automation', 'Analytics'] },
    { name: 'Pro', price: annual ? '$49' : '$79', features: ['Up to 50k contacts', 'AI optimization', 'Priority support'] },
    { name: 'Business', price: annual ? '$99' : '$149', features: ['Unlimited contacts', 'Custom workflows', 'Dedicated account manager'] },
  ];
  
  return (
    <Section className="bg-white" id="pricing">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <Badge variant="default" className="mb-3">Pricing</Badge>
        <h2 className="text-3xl font-bold text-gray-900">
          Choose the plan that fits your team
        </h2>
        <div className="flex items-center justify-center mt-6 space-x-3">
          <span className={`text-sm ${!annual ? 'font-semibold text-gray-900' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button 
            onClick={() => setAnnual(!annual)} 
            className="relative w-12 h-6 bg-gray-200 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            role="switch"
            aria-checked={annual}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${annual ? 'translate-x-6' : ''}`} />
          </button>
          <span className={`text-sm ${annual ? 'font-semibold text-gray-900' : 'text-gray-500'}`}>
            Annual <span className="text-green-600 text-xs">(-20%)</span>
          </span>
        </div>
      </div>
      <div className="grid md:grid-cols-4 gap-6">
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition ${index === 2 ? 'border-indigo-400 shadow-md' : ''}`}
          >
            <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
            <p className="mt-2 text-3xl font-extrabold text-gray-900">
              {plan.price}
              <span className="text-sm font-medium text-gray-500">/mo</span>
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center">
                  <Check className="h-4 w-4 text-green-500 mr-2" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button 
              variant={index === 2 ? 'primary' : 'secondary'} 
              size="md" 
              className="w-full mt-6"
            >
              Get started
            </Button>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Pricing;