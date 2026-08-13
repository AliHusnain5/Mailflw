import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function Testimonials() {
  const testimonials = [
    { quote: 'MailFlow increased our open rates by 40% in just two weeks.', name: 'Sarah K.', role: 'CMO, TechStart' },
    { quote: 'The automation builder is a game changer. We saved 10 hours a week.', name: 'Mike R.', role: 'Head of Growth' },
  ];
  
  return (
    <Section className="bg-indigo-50/30">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Badge variant="default" className="mb-3">Testimonials</Badge>
        <h2 className="text-3xl font-bold text-gray-900">
          Loved by marketers everywhere
        </h2>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-gray-700 italic">"{testimonial.quote}"</p>
            <div className="mt-4 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                {testimonial.name[0]}
              </div>
              <div>
                <p className="font-medium text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default Testimonials;