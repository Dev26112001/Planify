import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, CreditCard as Edit, Trash2, FileText, X } from 'lucide-react';
import { ArchivedIdea } from '../types';
import { store } from '../store';

interface IdeaArchiveProps {
  onBack: () => void;
  onConvertToPlan: (planId: string) => void;
}

export function IdeaArchive({ onBack, onConvertToPlan }: IdeaArchiveProps) {
  const [ideas, setIdeas] = useState<ArchivedIdea[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tags: [] as string[],
  });

  useEffect(() => {
    loadIdeas();
  }, []);

  const loadIdeas = () => {
    setIdeas(store.getIdeas());
  };

  const handleCreate = () => {
    if (!formData.title.trim()) return;

    store.createIdea(formData.title, formData.description, formData.tags);
    setFormData({ title: '', description: '', tags: [] });
    setIsCreating(false);
    loadIdeas();
  };

  const handleEdit = (idea: ArchivedIdea) => {
    setEditingId(idea.id);
    setFormData({
      title: idea.title,
      description: idea.description,
      tags: idea.tags,
    });
  };

  const handleUpdate = () => {
    if (!editingId || !formData.title.trim()) return;

    store.updateIdea(editingId, formData);
    setEditingId(null);
    setFormData({ title: '', description: '', tags: [] });
    loadIdeas();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this idea?')) {
      store.deleteIdea(id);
      loadIdeas();
    }
  };

  const handleConvert = (ideaId: string) => {
    const newPlan = store.convertIdeaToPlan(ideaId);
    if (newPlan) {
      onConvertToPlan(newPlan.id);
    }
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingId(null);
    setFormData({ title: '', description: '', tags: [] });
  };

  const addTag = (tag: string) => {
    if (tag.trim() && !formData.tags.includes(tag.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tag.trim()] });
    }
  };

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter((t) => t !== tag) });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <button
                onClick={onBack}
                className="flex items-center text-slate-600 hover:text-slate-900 transition-colors mb-4"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Dashboard
              </button>
              <h1 className="text-3xl font-bold text-slate-900">Idea Archive</h1>
              <p className="text-slate-600 mt-1">Capture and organize your business ideas</p>
            </div>
            <button
              onClick={() => setIsCreating(true)}
              className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Idea
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {(isCreating || editingId) && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border-2 border-blue-200">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              {editingId ? 'Edit Idea' : 'New Idea'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                  placeholder="Your business idea name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow resize-none"
                  placeholder="Describe your idea..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                    >
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-2 hover:text-blue-900"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <input
                  type="text"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTag(e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-shadow"
                  placeholder="Add tags (press Enter)"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={editingId ? handleUpdate : handleCreate}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button
                  onClick={handleCancel}
                  className="px-6 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {ideas.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No ideas yet</h3>
            <p className="text-slate-600 mb-6">
              Start capturing your business ideas here
            </p>
            <button
              onClick={() => setIsCreating(true)}
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Idea
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
              <div
                key={idea.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden border border-slate-200"
              >
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
                    {idea.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                    {idea.description || 'No description'}
                  </p>

                  {idea.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {idea.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="text-xs text-slate-500 mb-4">
                    {formatDate(idea.createdAt)}
                  </div>

                  {idea.convertedToPlanId ? (
                    <div className="bg-green-50 text-green-700 text-sm px-3 py-2 rounded-lg">
                      Converted to plan
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleConvert(idea.id)}
                        className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <FileText className="w-4 h-4 mr-1.5" />
                        Convert to Plan
                      </button>
                      <button
                        onClick={() => handleEdit(idea)}
                        className="flex items-center justify-center px-3 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(idea.id)}
                        className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
