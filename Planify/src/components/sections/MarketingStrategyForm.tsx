import { Plus, X } from 'lucide-react';

interface MarketingStrategyData {
  channels?: string[];
  customerAcquisition?: string;
  branding?: string;
}

interface MarketingStrategyFormProps {
  data: MarketingStrategyData;
  onChange: (data: MarketingStrategyData) => void;
}

export function MarketingStrategyForm({ data, onChange }: MarketingStrategyFormProps) {
  const channels = data.channels || [];

  const handleChange = (field: keyof MarketingStrategyData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addChannel = () => {
    handleChange('channels', [...channels, '']);
  };

  const updateChannel = (index: number, value: string) => {
    const updated = [...channels];
    updated[index] = value;
    handleChange('channels', updated);
  };

  const removeChannel = (index: number) => {
    handleChange(
      'channels',
      channels.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Marketing Channels
        </label>
        <div className="space-y-3">
          {channels.map((channel, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={channel}
                onChange={(e) => updateChannel(index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Instagram & TikTok marketing"
              />
              <button
                onClick={() => removeChannel(index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addChannel}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Channel
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Customer Acquisition Strategy
        </label>
        <textarea
          value={data.customerAcquisition || ''}
          onChange={(e) => handleChange('customerAcquisition', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="Launch with influencer partnerships, offer first-month free trials, implement referral program with rewards."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Branding & Positioning
        </label>
        <textarea
          value={data.branding || ''}
          onChange={(e) => handleChange('branding', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="Modern, eco-conscious brand that emphasizes convenience and sustainability. Clean aesthetic with earth tones."
        />
      </div>
    </div>
  );
}
