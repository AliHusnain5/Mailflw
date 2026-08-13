import { ArrowRight } from 'lucide-react';
import Section from '../../../components/ui/Section';
import Button from '../../../components/ui/Button';

function FinalCTA() {
  return (
    <Section className="bg-indigo-600">
      <div className="text-center text-white max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold">
          Start sending emails that convert
        </h2>
        <p className="mt-3 text-indigo-100">
          Join thousands of teams already using MailFlow.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button 
            variant="secondary" 
            size="lg" 
            icon={<ArrowRight className="h-5 w-5" />}
          >
            Start free trial
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-white text-white hover:bg-white/10"
          >
            Contact sales
          </Button>
        </div>
      </div>
    </Section>
  );
}

export default FinalCTA;