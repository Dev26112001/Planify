import { Plus, X } from 'lucide-react';

interface BusinessModelData {
  revenueStreams?: string[];
  pricing?: string;
  costStructure?: string;
}

interface BusinessModelFormProps {
  data: BusinessModelData;
  onChange: (data: BusinessModelData) => void;
}

export function BusinessModelForm({ data, onChange }: BusinessModelFormProps) {
  const streams = data.revenueStreams || [];

  const handleChange = (field: keyof BusinessModelData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addStream = () => {
    handleChange('revenueStreams', [...streams, '']);
  };

  const updateStream = (index: number, value: string) => {
    const updated = [...streams];
    updated[index] = value;
    handleChange('revenueStreams', updated);
  };

  const removeStream = (index: number) => {
    handleChange(
      'revenueStreams',
      streams.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Revenue Streams
        </label>
        <div className="space-y-3">
          {streams.map((stream, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={stream}
                onChange={(e) => updateStream(index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Monthly subscription fees"
              />
              <button
                onClick={() => removeStream(index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addStream}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Revenue Stream
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Pricing Strategy
        </label>
        <textarea
          value={data.pricing || ''}
          onChange={(e) => handleChange('pricing', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="Tiered subscription model: Basic ($29/month), Premium ($49/month), Enterprise ($99/month)"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Cost Structure
        </label>
        <textarea
          value={data.costStructure || ''}
          onChange={(e) => handleChange('costStructure', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="Product sourcing (40%), shipping & fulfillment (15%), marketing (20%), operations (15%), tech platform (10%)"
        />
      </div>
    </div>
  );
}
