import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function FAQ() {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: 'Can I switch plans later?', a: 'Yes, you can upgrade or downgrade anytime.' },
    { q: 'Is there a free trial?', a: 'Yes, all plans include a 14-day free trial.' },
    { q: 'What integrations do you support?', a: 'We support Stripe, SMTP, webhooks, Slack, and more.' },
    { q: 'Is my data secure?', a: 'Absolutely. We use enterprise-grade encryption and security.' },
  ];
  
  return (
    <Section className="bg-gray-50/80" id="faq">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Badge variant="default" className="mb-3">FAQ</Badge>
        <h2 className="text-3xl font-bold text-gray-900">
          Frequently asked questions
        </h2>
      </div>
      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <button 
              className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
              onClick={() => setOpen(open === index ? null : index)}
              aria-expanded={open === index}
            >
              <span className="font-medium text-gray-900">{faq.q}</span>
              <ChevronDown 
                className={`h-5 w-5 text-gray-500 transition-transform ${open === index ? 'rotate-180' : ''}`} 
              />
            </button>
            {open === index && (
              <div className="px-6 pb-4 text-gray-600">{faq.a}</div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

export default FAQ;