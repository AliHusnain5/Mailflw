import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function Automation() {
  return (
    <Section className="bg-indigo-50/50">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Badge variant="purple" className="mb-3">Automation</Badge>
          <h2 className="text-3xl font-bold text-gray-900">
            Build powerful workflows with visual automation
          </h2>
          <p className="mt-3 text-gray-600">
            Triggers, conditions, delays, and email actions — all in a drag‑and‑drop canvas.
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center space-x-3">
              <span className="bg-indigo-100 text-indigo-800 p-1 rounded">🔹</span>
              <span>Trigger: user signs up</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="bg-amber-100 text-amber-800 p-1 rounded">🔹</span>
              <span>Condition: has completed profile?</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="bg-blue-100 text-blue-800 p-1 rounded">🔹</span>
              <span>Delay: wait 2 days</span>
            </div>
            <div className="flex items-center space-x-3">
              <span className="bg-green-100 text-green-800 p-1 rounded">🔹</span>
              <span>Email: send onboarding sequence</span>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
          <img 
            src="https://placehold.co/600x300/1e293b/ffffff?text=Automation+Workflow" 
            alt="Automation workflow" 
            className="rounded-lg" 
          />
        </div>
      </div>
    </Section>
  );
}

export default Automation;