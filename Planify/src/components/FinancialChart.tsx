interface FinancialProjection {
  month: string;
  revenue: number;
  expenses: number;
}

interface FinancialChartProps {
  data: FinancialProjection[];
}

export function FinancialChart({ data }: FinancialChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500">
        No financial data available
      </div>
    );
  }

  const maxValue = Math.max(
    ...data.map((d) => Math.max(d.revenue, d.expenses)),
    100
  );

  const getBarHeight = (value: number) => {
    return (value / maxValue) * 100;
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-6 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span className="text-sm text-slate-700">Revenue</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-sm text-slate-700">Expenses</span>
        </div>
      </div>

      <div className="bg-slate-50 rounded-lg p-6">
        <div className="flex items-end justify-around gap-2 h-64">
          {data.map((item, index) => (
            <div key={index} className="flex flex-col items-center flex-1 max-w-[80px]">
              <div className="flex items-end justify-center gap-1 w-full h-48 mb-2">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className="w-full bg-blue-500 rounded-t transition-all duration-300 hover:bg-blue-600 relative group"
                    style={{ height: `${getBarHeight(item.revenue)}%` }}
                  >
                    <span className="hidden group-hover:block absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      {formatCurrency(item.revenue)}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-center flex-1">
                  <div
                    className="w-full bg-red-500 rounded-t transition-all duration-300 hover:bg-red-600 relative group"
                    style={{ height: `${getBarHeight(item.expenses)}%` }}
                  >
                    <span className="hidden group-hover:block absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      {formatCurrency(item.expenses)}
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-xs text-slate-600 text-center break-words">
                {item.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-sm text-slate-600 mb-1">Total Revenue</div>
          <div className="text-xl font-bold text-blue-600">
            {formatCurrency(data.reduce((sum, item) => sum + item.revenue, 0))}
          </div>
        </div>
        <div className="bg-red-50 rounded-lg p-4">
          <div className="text-sm text-slate-600 mb-1">Total Expenses</div>
          <div className="text-xl font-bold text-red-600">
            {formatCurrency(data.reduce((sum, item) => sum + item.expenses, 0))}
          </div>
        </div>
      </div>
    </div>
  );
}
