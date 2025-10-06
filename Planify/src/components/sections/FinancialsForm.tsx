import { Plus, X } from 'lucide-react';

interface FinancialProjection {
  month: string;
  revenue: number;
  expenses: number;
}

interface FinancialsData {
  revenueProjections?: FinancialProjection[];
  breakEven?: string;
  fundingNeeded?: string;
}

interface FinancialsFormProps {
  data: FinancialsData;
  onChange: (data: FinancialsData) => void;
}

export function FinancialsForm({ data, onChange }: FinancialsFormProps) {
  const projections = data.revenueProjections || [];

  const handleChange = (field: keyof FinancialsData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addProjection = () => {
    handleChange('revenueProjections', [
      ...projections,
      { month: '', revenue: 0, expenses: 0 },
    ]);
  };

  const updateProjection = (index: number, field: keyof FinancialProjection, value: string | number) => {
    const updated = [...projections];
    updated[index] = { ...updated[index], [field]: value };
    handleChange('revenueProjections', updated);
  };

  const removeProjection = (index: number) => {
    handleChange(
      'revenueProjections',
      projections.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Revenue & Expense Projections
        </label>
        <div className="space-y-3">
          {projections.map((projection, index) => (
            <div key={index} className="flex gap-2 items-center">
              <input
                type="text"
                value={projection.month}
                onChange={(e) => updateProjection(index, 'month', e.target.value)}
                className="w-32 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="Month 1"
              />
              <div className="flex-1 flex gap-2">
                <div className="flex-1">
                  <input
                    type="number"
                    value={projection.revenue}
                    onChange={(e) => updateProjection(index, 'revenue', parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                    placeholder="Revenue"
                  />
                </div>
                <div className="flex-1">
                  <input
                    type="number"
                    value={projection.expenses}
                    onChange={(e) => updateProjection(index, 'expenses', parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                    placeholder="Expenses"
                  />
                </div>
              </div>
              <button
                onClick={() => removeProjection(index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addProjection}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Projection
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Break-Even Analysis
        </label>
        <textarea
          value={data.breakEven || ''}
          onChange={(e) => handleChange('breakEven', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="Expected to break even in month 8 with 500 active subscribers."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Funding Needed
        </label>
        <textarea
          value={data.fundingNeeded || ''}
          onChange={(e) => handleChange('fundingNeeded', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="Seeking $150,000 seed funding for initial inventory, marketing, and 6 months runway."
        />
      </div>
    </div>
  );
}
