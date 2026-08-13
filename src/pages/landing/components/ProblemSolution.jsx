import Section from '../../../components/ui/Section';
import Badge from '../../../components/ui/Badge';

function ProblemSolution() {
  return (
    <Section className="bg-white">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <Badge variant="default" className="mb-3">The problem</Badge>
          <h2 className="text-3xl font-bold text-gray-900">
            Email marketing is too complex and time‑consuming
          </h2>
          <ul className="mt-6 space-y-3 text-gray-600">
            <li className="flex items-start">
              <span className="text-red-400 mr-2">✕</span>
              Low deliverability and spam filters
            </li>
            <li className="flex items-start">
              <span className="text-red-400 mr-2">✕</span>
              Manual segmentation and personalization
            </li>
            <li className="flex items-start">
              <span className="text-red-400 mr-2">✕</span>
              No clear ROI tracking
            </li>
          </ul>
        </div>
        <div>
          <Badge variant="success" className="mb-3">MailFlow solution</Badge>
          <h2 className="text-3xl font-bold text-gray-900">
            Automated, intelligent, and actionable
          </h2>
          <ul className="mt-6 space-y-3 text-gray-600">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              AI‑powered deliverability optimization
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Dynamic audience segmentation
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              Real‑time analytics dashboard
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

export default ProblemSolution;