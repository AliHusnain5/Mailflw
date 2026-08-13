import { UserPlus, Play, Clock, BarChart3 } from 'lucide-react';
import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function HowItWorks() {
  const steps = [
    { icon: <UserPlus />, title: 'Add Audience', desc: 'Import contacts from CSV, CRM, or integration.' },
    { icon: <Play />, title: 'Create Campaign', desc: 'Design your email with our drag‑and‑drop builder.' },
    { icon: <Clock />, title: 'Automate & Schedule', desc: 'Set triggers and schedule delivery times.' },
    { icon: <BarChart3 />, title: 'Track Results', desc: 'Monitor performance and optimize in real time.' },
  ];
  
  return (
    <Section className="bg-white">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="purple" className="mb-3">How it works</Badge>
        <h2 className="text-3xl font-bold text-gray-900">
          Start sending better emails in 4 steps
        </h2>
      </div>
      <div className="grid md:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="text-center">
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto mb-4">
              {step.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
            <p className="text-gray-500 text-sm mt-2">{step.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default HowItWorks;