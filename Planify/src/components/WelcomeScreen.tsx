import { Lightbulb, TrendingUp, FileText } from 'lucide-react';

interface WelcomeScreenProps {
  onStartPlanning: () => void;
}

export function WelcomeScreen({ onStartPlanning }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-2xl mb-8 shadow-lg">
            <FileText className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Planify
          </h1>

          <p className="text-2xl text-slate-600 mb-4 font-light">
            Transform Your Ideas Into Structured Business Plans
          </p>

          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            Whether you're launching a startup or exploring a new venture,
            Planify guides you through creating a comprehensive one-page business plan
            that investors and stakeholders will understand.
          </p>

          <button
            onClick={onStartPlanning}
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Start Planning
            <TrendingUp className="ml-2 w-5 h-5" />
          </button>

          <div className="grid md:grid-cols-3 gap-8 mt-24">
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Lightbulb className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Capture Ideas
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Start with a simple idea and transform it into a structured business plan with guided sections.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Build Strategically
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Follow our step-by-step builder covering everything from market analysis to financials.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                Share & Export
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Download your plan as PDF or share a link with collaborators and investors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
