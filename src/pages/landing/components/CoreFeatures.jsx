import { Zap, Settings, Users, Mail, Clock, BarChart3 } from 'lucide-react';
import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function CoreFeatures() {
  const features = [
    { icon: <Zap />, title: 'Campaign Management', desc: 'Create, send, and monitor campaigns from a single interface.' },
    { icon: <Settings />, title: 'Smart Automation', desc: 'Build complex workflows with triggers, conditions, and actions.' },
    { icon: <Users />, title: 'Audience Management', desc: 'Segment users based on behavior, demographics, and more.' },
    { icon: <Mail />, title: 'Email Templates', desc: 'Choose from 100+ responsive templates or build your own.' },
    { icon: <Clock />, title: 'Campaign Scheduling', desc: 'Schedule emails for optimal delivery times automatically.' },
    { icon: <BarChart3 />, title: 'Real-time Analytics', desc: 'Track opens, clicks, conversions, and revenue in real time.' },
  ];
  
  return (
    <Section className="bg-gray-50/80">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="default" className="mb-3">Features</Badge>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Everything you need to succeed
        </h2>
        <p className="mt-4 text-gray-600">
          From campaign creation to deep analytics, MailFlow has you covered.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group"
          >
            <div className="text-indigo-600 mb-3 group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
            <p className="mt-2 text-gray-500 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default CoreFeatures;