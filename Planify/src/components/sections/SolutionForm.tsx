import { Plus, X } from 'lucide-react';

interface SolutionData {
  description?: string;
  uniqueApproach?: string;
  keyFeatures?: string[];
}

interface SolutionFormProps {
  data: SolutionData;
  onChange: (data: SolutionData) => void;
}

export function SolutionForm({ data, onChange }: SolutionFormProps) {
  const keyFeatures = data.keyFeatures || [];

  const handleChange = (field: keyof SolutionData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addFeature = () => {
    handleChange('keyFeatures', [...keyFeatures, '']);
  };

  const updateFeature = (index: number, value: string) => {
    const updated = [...keyFeatures];
    updated[index] = value;
    handleChange('keyFeatures', updated);
  };

  const removeFeature = (index: number) => {
    handleChange(
      'keyFeatures',
      keyFeatures.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Solution Description
        </label>
        <textarea
          value={data.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="A subscription-based eco-friendly cleaning product delivery service that includes cleaning guides and time-saving tips."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Unique Approach
          <span className="text-slate-500 font-normal ml-1">
            (What makes your solution different?)
          </span>
        </label>
        <textarea
          value={data.uniqueApproach || ''}
          onChange={(e) => handleChange('uniqueApproach', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="We combine personalized product recommendations with educational content and flexible subscription plans."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Key Features
        </label>
        <div className="space-y-3">
          {keyFeatures.map((feature, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={feature}
                onChange={(e) => updateFeature(index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Personalized cleaning plans"
              />
              <button
                onClick={() => removeFeature(index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addFeature}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Feature
        </button>
      </div>
    </div>
  );
}
