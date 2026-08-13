import { Check } from 'lucide-react';
import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function TeamCollaboration() {
  return (
    <Section className="bg-white">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Badge variant="purple" className="mb-3">Team collaboration</Badge>
          <h2 className="text-3xl font-bold text-gray-900">
            Work together, ship faster
          </h2>
          <p className="text-gray-600 mt-3">
            Workspaces, team members, and granular roles & permissions.
          </p>
          <ul className="mt-4 space-y-2 text-gray-600">
            <li className="flex items-center">
              <Check className="h-5 w-5 text-green-500 mr-2" /> 
              Shared workspaces
            </li>
            <li className="flex items-center">
              <Check className="h-5 w-5 text-green-500 mr-2" /> 
              Role-based access
            </li>
            <li className="flex items-center">
              <Check className="h-5 w-5 text-green-500 mr-2" /> 
              Activity audit logs
            </li>
          </ul>
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <img 
            src="https://placehold.co/500x250/1e293b/ffffff?text=Team+Workspace" 
            alt="Team workspace" 
            className="rounded-lg" 
          />
        </div>
      </div>
    </Section>
  );
}

export default TeamCollaboration;