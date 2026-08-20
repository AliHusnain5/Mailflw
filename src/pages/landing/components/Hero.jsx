import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';

function Hero() {
  return (
    <Section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-50">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Badge variant="purple" className="mb-4">🚀 New: AI-powered automation</Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
            Email marketing that <span className="text-indigo-600">converts</span> — on autopilot
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-lg">
            MailFlow helps you send smarter campaigns, automate workflows, and grow your revenue — all from one beautiful dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/signup">
              <Button size="lg" icon={<ArrowRight className="h-5 w-5" />}>Start free trial</Button>
            </Link>
            <Link to="/signup">
              <Button variant="secondary" size="lg">See live demo</Button>
            </Link>
          </div>
          <div className="mt-8 flex items-center space-x-6">
            <div className="flex -space-x-2">
              {[1,2,3,4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-700">
                  U
                </div>
              ))}
            </div>
            <span className="text-sm text-gray-500">Join 10,000+ marketers</span>
          </div>
        </div>
        <div className="relative">
          <div className="bg-white rounded-2xl shadow-2xl p-4 border border-gray-100">
            <img 
              src="https://placehold.co/600x400/1e293b/ffffff?text=Dashboard+Preview" 
              alt="Dashboard preview" 
              className="rounded-lg w-full" 
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent pointer-events-none rounded-2xl"></div>
          </div>
          <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-3 border border-gray-100 hidden md:block">
            <div className="flex items-center space-x-2">
              <span className="text-green-500">●</span>
              <span className="text-sm font-medium">98% delivery rate</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Hero;