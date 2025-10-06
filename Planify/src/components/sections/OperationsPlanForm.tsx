import { Plus, X } from 'lucide-react';

interface OperationsPlanData {
  keyActivities?: string[];
  resources?: string[];
  partnerships?: string[];
}

interface OperationsPlanFormProps {
  data: OperationsPlanData;
  onChange: (data: OperationsPlanData) => void;
}

export function OperationsPlanForm({ data, onChange }: OperationsPlanFormProps) {
  const activities = data.keyActivities || [];
  const resources = data.resources || [];
  const partnerships = data.partnerships || [];

  const handleChange = (field: keyof OperationsPlanData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addItem = (field: keyof OperationsPlanData, items: string[]) => {
    handleChange(field, [...items, '']);
  };

  const updateItem = (field: keyof OperationsPlanData, items: string[], index: number, value: string) => {
    const updated = [...items];
    updated[index] = value;
    handleChange(field, updated);
  };

  const removeItem = (field: keyof OperationsPlanData, items: string[], index: number) => {
    handleChange(
      field,
      items.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Key Activities
        </label>
        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={activity}
                onChange={(e) => updateItem('keyActivities', activities, index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Product sourcing and quality control"
              />
              <button
                onClick={() => removeItem('keyActivities', activities, index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => addItem('keyActivities', activities)}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Activity
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Key Resources
        </label>
        <div className="space-y-3">
          {resources.map((resource, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={resource}
                onChange={(e) => updateItem('resources', resources, index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., E-commerce platform, warehouse space"
              />
              <button
                onClick={() => removeItem('resources', resources, index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => addItem('resources', resources)}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Resource
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Key Partnerships
        </label>
        <div className="space-y-3">
          {partnerships.map((partnership, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={partnership}
                onChange={(e) => updateItem('partnerships', partnerships, index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Eco-friendly product manufacturers"
              />
              <button
                onClick={() => removeItem('partnerships', partnerships, index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => addItem('partnerships', partnerships)}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Partnership
        </button>
      </div>
    </div>
  );
}
