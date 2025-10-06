import { Plus, X } from 'lucide-react';

interface USPData {
  uniqueSellingProposition?: string;
  competitiveAdvantages?: string[];
}

interface USPFormProps {
  data: USPData;
  onChange: (data: USPData) => void;
}

export function USPForm({ data, onChange }: USPFormProps) {
  const advantages = data.competitiveAdvantages || [];

  const handleChange = (field: keyof USPData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addAdvantage = () => {
    handleChange('competitiveAdvantages', [...advantages, '']);
  };

  const updateAdvantage = (index: number, value: string) => {
    const updated = [...advantages];
    updated[index] = value;
    handleChange('competitiveAdvantages', updated);
  };

  const removeAdvantage = (index: number) => {
    handleChange(
      'competitiveAdvantages',
      advantages.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Unique Selling Proposition
          <span className="text-slate-500 font-normal ml-1">
            (What makes you the best choice?)
          </span>
        </label>
        <textarea
          value={data.uniqueSellingProposition || ''}
          onChange={(e) => handleChange('uniqueSellingProposition', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="We're the only subscription service that combines certified eco-friendly products with personalized cleaning education and flexible plans."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Competitive Advantages
        </label>
        <div className="space-y-3">
          {advantages.map((advantage, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={advantage}
                onChange={(e) => updateAdvantage(index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Proprietary product formulas"
              />
              <button
                onClick={() => removeAdvantage(index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addAdvantage}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Advantage
        </button>
      </div>
    </div>
  );
}
