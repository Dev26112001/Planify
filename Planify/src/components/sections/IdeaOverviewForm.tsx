interface IdeaOverviewData {
  title?: string;
  elevatorPitch?: string;
  vision?: string;
}

interface IdeaOverviewFormProps {
  data: IdeaOverviewData;
  onChange: (data: IdeaOverviewData) => void;
}

export function IdeaOverviewForm({ data, onChange }: IdeaOverviewFormProps) {
  const handleChange = (field: keyof IdeaOverviewData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Business Name
        </label>
        <input
          type="text"
          value={data.title || ''}
          onChange={(e) => handleChange('title', e.target.value)}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
          placeholder="e.g., EcoClean Solutions"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Elevator Pitch
          <span className="text-slate-500 font-normal ml-1">
            (A concise 1-2 sentence summary)
          </span>
        </label>
        <textarea
          value={data.elevatorPitch || ''}
          onChange={(e) => handleChange('elevatorPitch', e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="We help busy professionals maintain clean homes with eco-friendly products delivered on a subscription basis."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Vision Statement
          <span className="text-slate-500 font-normal ml-1">
            (Where do you see this business in 3-5 years?)
          </span>
        </label>
        <textarea
          value={data.vision || ''}
          onChange={(e) => handleChange('vision', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
          placeholder="To become the leading sustainable cleaning solution provider in North America, transforming how families maintain healthy, eco-friendly homes."
        />
      </div>
    </div>
  );
}
