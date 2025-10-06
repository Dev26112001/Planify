import { Plus, X } from 'lucide-react';

interface ProblemData {
  problemStatement?: string;
  painPoints?: string[];
}

interface ProblemFormProps {
  data: ProblemData;
  onChange: (data: ProblemData) => void;
}

export function ProblemForm({ data, onChange }: ProblemFormProps) {
  const painPoints = data.painPoints || [];

  const handleChange = (field: keyof ProblemData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addPainPoint = () => {
    handleChange('painPoints', [...painPoints, '']);
  };

  const updatePainPoint = (index: number, value: string) => {
    const updated = [...painPoints];
    updated[index] = value;
    handleChange('painPoints', updated);
  };

  const removePainPoint = (index: number) => {
    handleChange(
      'painPoints',
      painPoints.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Problem Statement
          <span className="text-slate-500 font-normal ml-1">
            (What core problem does your business solve?)
          </span>
        </label>
        <textarea
          value={data.problemStatement || ''}
          onChange={(e) => handleChange('problemStatement', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="Busy professionals struggle to maintain clean homes due to time constraints and lack of eco-friendly cleaning options."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Key Pain Points
        </label>
        <div className="space-y-3">
          {painPoints.map((point, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={point}
                onChange={(e) => updatePainPoint(index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Limited time for cleaning tasks"
              />
              <button
                onClick={() => removePainPoint(index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addPainPoint}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Pain Point
        </button>
      </div>
    </div>
  );
}
