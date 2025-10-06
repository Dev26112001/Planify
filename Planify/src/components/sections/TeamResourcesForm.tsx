import { Plus, X } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
}

interface TeamResourcesData {
  teamMembers?: TeamMember[];
  advisors?: string[];
  keyHires?: string[];
}

interface TeamResourcesFormProps {
  data: TeamResourcesData;
  onChange: (data: TeamResourcesData) => void;
}

export function TeamResourcesForm({ data, onChange }: TeamResourcesFormProps) {
  const members = data.teamMembers || [];
  const advisors = data.advisors || [];
  const keyHires = data.keyHires || [];

  const handleChange = (field: keyof TeamResourcesData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const addMember = () => {
    handleChange('teamMembers', [...members, { name: '', role: '' }]);
  };

  const updateMember = (index: number, field: keyof TeamMember, value: string) => {
    const updated = [...members];
    updated[index] = { ...updated[index], [field]: value };
    handleChange('teamMembers', updated);
  };

  const removeMember = (index: number) => {
    handleChange(
      'teamMembers',
      members.filter((_, i) => i !== index)
    );
  };

  const addItem = (field: 'advisors' | 'keyHires', items: string[]) => {
    handleChange(field, [...items, '']);
  };

  const updateItem = (field: 'advisors' | 'keyHires', items: string[], index: number, value: string) => {
    const updated = [...items];
    updated[index] = value;
    handleChange(field, updated);
  };

  const removeItem = (field: 'advisors' | 'keyHires', items: string[], index: number) => {
    handleChange(
      field,
      items.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Current Team Members
        </label>
        <div className="space-y-3">
          {members.map((member, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={member.name}
                onChange={(e) => updateMember(index, 'name', e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="Name"
              />
              <input
                type="text"
                value={member.role}
                onChange={(e) => updateMember(index, 'role', e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="Role"
              />
              <button
                onClick={() => removeMember(index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={addMember}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Team Member
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Advisors
        </label>
        <div className="space-y-3">
          {advisors.map((advisor, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={advisor}
                onChange={(e) => updateItem('advisors', advisors, index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Jane Smith - 20 years in e-commerce"
              />
              <button
                onClick={() => removeItem('advisors', advisors, index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => addItem('advisors', advisors)}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Advisor
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Key Hires Needed
        </label>
        <div className="space-y-3">
          {keyHires.map((hire, index) => (
            <div key={index} className="flex gap-2">
              <input
                type="text"
                value={hire}
                onChange={(e) => updateItem('keyHires', keyHires, index, e.target.value)}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                placeholder="e.g., Head of Marketing (Q2 2024)"
              />
              <button
                onClick={() => removeItem('keyHires', keyHires, index)}
                className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={() => addItem('keyHires', keyHires)}
          className="mt-3 flex items-center px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Key Hire
        </button>
      </div>
    </div>
  );
}
