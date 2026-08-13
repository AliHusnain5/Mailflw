import Section from '../../../components/ui/Section';

function TrustedBy() {
  const logos = ['Stripe', 'Slack', 'Notion', 'Vercel', 'Linear'];
  
  return (
    <Section className="py-8 border-y border-gray-100 bg-gray-50/50">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">
          Trusted by leading teams
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {logos.map((logo) => (
            <span key={logo} className="text-gray-400 font-semibold text-lg">{logo}</span>
          ))}
        </div>
        <div className="flex items-center space-x-4 text-sm">
          <span className="text-gray-700">
            <span className="font-bold text-indigo-600">2.5M+</span> emails sent
          </span>
          <span className="text-gray-300">|</span>
          <span className="text-gray-700">
            <span className="font-bold text-indigo-600">98%</span> open rate
          </span>
        </div>
      </div>
    </Section>
  );
}

export default TrustedBy;