import { useState, useEffect } from 'react';
import { Plus, FileText, CreditCard as Edit, Eye, Trash2, Archive, Lightbulb } from 'lucide-react';
import { BusinessPlan, ArchivedIdea } from '../types';
import { store } from '../store';

interface DashboardProps {
  onEditPlan: (planId: string) => void;
  onPreviewPlan: (planId: string) => void;
  onViewIdeas: () => void;
}

export function Dashboard({ onEditPlan, onPreviewPlan, onViewIdeas }: DashboardProps) {
  const [plans, setPlans] = useState<BusinessPlan[]>([]);
  const [ideas, setIdeas] = useState<ArchivedIdea[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'draft' | 'completed'>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setPlans(store.getPlans());
    setIdeas(store.getIdeas());
  };

  const handleCreatePlan = () => {
    const newPlan = store.createPlan();
    onEditPlan(newPlan.id);
  };

  const handleDeletePlan = (id: string) => {
    if (confirm('Are you sure you want to delete this plan?')) {
      store.deletePlan(id);
      loadData();
    }
  };

  const handleArchivePlan = (id: string) => {
    store.updatePlan(id, { status: 'archived' });
    loadData();
  };

  const filteredPlans = plans.filter((plan) => {
    if (plan.status === 'archived') return false;
    if (filterStatus === 'all') return true;
    return plan.status === filterStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'draft':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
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
              <h1 className="text-3xl font-bold text-slate-900">Planify</h1>
              <p className="text-slate-600 mt-1">Your Business Plans</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onViewIdeas}
                className="flex items-center px-4 py-2 text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                Idea Archive ({ideas.length})
              </button>
              <button
                onClick={handleCreatePlan}
                className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Business Plan
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Plans
          </button>
          <button
            onClick={() => setFilterStatus('draft')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'draft'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Drafts
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filterStatus === 'completed'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Completed
          </button>
        </div>

        {filteredPlans.length === 0 ? (
          <div className="bg-white rounded-2xl p-16 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No plans yet</h3>
            <p className="text-slate-600 mb-6">
              Create your first business plan to get started
            </p>
            <button
              onClick={handleCreatePlan}
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Plan
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlans.map((plan) => (
              <div
                key={plan.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden border border-slate-200"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
                        {plan.title}
                      </h3>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          plan.status
                        )}`}
                      >
                        {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-slate-600 mb-2">
                      <span>Progress</span>
                      <span className="font-medium">{plan.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full transition-all duration-300"
                        style={{ width: `${plan.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 mb-4">
                    Updated {formatDate(plan.updatedAt)}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => onEditPlan(plan.id)}
                      className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Edit className="w-4 h-4 mr-1.5" />
                      Edit
                    </button>
                    <button
                      onClick={() => onPreviewPlan(plan.id)}
                      className="flex items-center justify-center px-3 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleArchivePlan(plan.id)}
                      className="flex items-center justify-center px-3 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeletePlan(plan.id)}
                      className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
