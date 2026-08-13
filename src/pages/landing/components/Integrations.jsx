import { CreditCard, Mail, Code, Zap } from 'lucide-react';
import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function Integrations() {
  const integrations = [
    { name: 'Stripe', icon: <CreditCard className="h-6 w-6" /> },
    { name: 'SMTP', icon: <Mail className="h-6 w-6" /> },
    { name: 'Webhooks', icon: <Code className="h-6 w-6" /> },
    { name: 'Slack', icon: <Zap className="h-6 w-6" /> },
  ];
  
  return (
    <Section className="bg-gray-50/80">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Badge variant="default" className="mb-3">Integrations</Badge>
        <h2 className="text-3xl font-bold text-gray-900">
          Connect with your favorite tools
        </h2>
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {integrations.map((integration, index) => (
          <div 
            key={index} 
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-3 px-6"
          >
            <span className="text-indigo-600">{integration.icon}</span>
            <span className="font-medium text-gray-700">{integration.name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Integrations;