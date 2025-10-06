import { Plus, X } from 'lucide-react';

interface TargetMarketData {
  customerSegments?: string[];
  marketSize?: string;
  demographics?: string;
}

interface TargetMarketFormProps {
  data: TargetMarketData;
  onChange: (data: TargetMarketData) => void;
}

export function TargetMarketForm({ data, onChange }: TargetMarketFormProps) {
  const segments = data.customerSegments || [];

  const handleChange = (field: keyof TargetMarketData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addSegment = () => {
    handleChange('customerSegments', [...segments, '']);
  };

  const updateSegment = (index: number, value: string) => {
    const updated = [...segments];
    updated[index] = value;
    handleChange('customerSegments', updated);
  };

  const removeSegment = (index: number) => {
    handleChange(
      'customerSegments',
      segments.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Customer Segments
        </label>
        <div className="space-y-3">
          {segments.map((segment, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={segment}
                onChange={(e) => updateSegment(index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Working professionals aged 25-45"
              />
              <button
                onClick={() => removeSegment(index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addSegment}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Segment
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Market Size
          <span className="text-slate-500 font-normal ml-1">
            (Total addressable market)
          </span>
        </label>
        <textarea
          value={data.marketSize || ''}
          onChange={(e) => handleChange('marketSize', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="The eco-friendly cleaning market is valued at $X billion and growing at Y% annually."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Demographics & Psychographics
        </label>
        <textarea
          value={data.demographics || ''}
          onChange={(e) => handleChange('demographics', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="Urban professionals with household income of $75k+, environmentally conscious, value convenience and quality."
        />
      </div>
    </div>
  );
}
