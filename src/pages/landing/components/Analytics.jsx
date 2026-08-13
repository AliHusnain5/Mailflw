import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function Analytics() {
  const stats = [
    { label: 'Open Rate', value: '68%', change: '+12%' },
    { label: 'Click Rate', value: '24%', change: '+5%' },
    { label: 'Delivery Rate', value: '98%', change: '+2%' },
    { label: 'Bounce Rate', value: '1.2%', change: '-0.8%' },
    { label: 'Revenue', value: '$12.4k', change: '+23%' },
  ];
  
  return (
    <Section className="bg-white">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <Badge variant="success" className="mb-3">Analytics</Badge>
        <h2 className="text-3xl font-bold text-gray-900">
          Know what's working, in real time
        </h2>
        <p className="text-gray-600 mt-2">Every metric that matters, updated live.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-2xl text-center">
            <p className="text-xs text-gray-500 uppercase">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-gray-50 p-4 rounded-2xl border border-gray-200">
        <img 
          src="https://placehold.co/800x150/1e293b/ffffff?text=Analytics+Chart" 
          alt="Analytics chart" 
          className="rounded-lg" 
        />
      </div>
    </Section>
  );
}

export default Analytics;