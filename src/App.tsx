/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  LayoutGrid, 
  Table as TableIcon, 
  X, 
  PlusCircle, 
  ChevronRight,
  Info,
  Edit2,
  Trash2,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_ASSETS, CATEGORY_COLORS } from './data';
import { Asset, Industry, Category } from './types';

export default function App() {
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedAssetForDetails, setSelectedAssetForDetails] = useState<Asset | null>(null);

  const filteredAssets = useMemo(() => {
    return assets.filter(asset => 
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.modules.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [assets, searchQuery]);

  const industries: Industry[] = [
    'Banking', 'Insurance', 'BFSI', 'Manufacturing', 'Construction', 
    'Retail', 'Telecom', 'FinTech', 'ServiceNow GTM'
  ];

  const categories: Category[] = [
    'AI & NowAssist', 'Portal Solutions', 'WDF Workflow', 'Document Intelligence',
    'FSO/CSM', 'IntegrationHub', 'CRM Solutions', 'Field Service'
  ];

  const stats = useMemo(() => {
    const uniqueIndustries = new Set(assets.map(a => a.industry)).size;
    const totalAssets = assets.length;
    return {
      totalAssets,
      industries: uniqueIndustries,
      technologies: 15,
      success: '100%'
    };
  }, [assets]);

  const handleAddAsset = (newAsset: Asset) => {
    setAssets([...assets, newAsset]);
    setShowAddForm(false);
  };

  const handleUpdateAsset = (updatedAsset: Asset) => {
    setAssets(assets.map(a => a.id === updatedAsset.id ? updatedAsset : a));
    setEditingAsset(null);
  };

  const handleDeleteAsset = (id: string) => {
    setAssets(assets.filter(a => a.id !== id));
    if (selectedAssetForDetails?.id === id) setSelectedAssetForDetails(null);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans p-4 md:p-8">
      {/* Header Section */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 text-center shadow-sm mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 opacity-20" />
          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-emerald-950 mb-2">
            ServiceNow Assets Portfolio
          </h1>
          <p className="text-emerald-700 font-medium mb-4">
            {assets.length} Assets across {stats.industries} Industries
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm text-emerald-600 font-mono">
            {['AI', 'Portal', 'CRM', 'Document Intelligence', 'CSM', 'WDF'].map(tech => (
              <span key={tech} className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search assets, industries, modules..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => setView('grid')}
                className={`p-2 rounded-lg transition-all ${view === 'grid' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setView('table')}
                className={`p-2 rounded-lg transition-all ${view === 'table' ? 'bg-white shadow-sm text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
              >
                <TableIcon className="w-4 h-4" />
              </button>
            </div>
            <button 
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Add Asset
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto space-y-8">
        {view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {industries.map(industry => {
              const industryAssets = filteredAssets.filter(a => a.industry === industry);
              if (industryAssets.length === 0 && searchQuery) return null;
              
              return (
                <IndustryPanel 
                  key={industry} 
                  industry={industry} 
                  assets={industryAssets} 
                  onAssetClick={setSelectedAssetForDetails}
                />
              );
            })}
          </div>
        ) : (
          <TableView 
            assets={filteredAssets} 
            onEdit={setEditingAsset} 
            onDelete={handleDeleteAsset} 
          />
        )}

        {/* Feature Categories Legend */}
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-medium mb-6 flex items-center gap-2">
            <Filter className="w-5 h-5 text-emerald-600" />
            Key Feature Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
            {categories.map(cat => {
              const count = assets.filter(a => a.categories.includes(cat)).length;
              return (
                <div key={cat} className="flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full border-2 ${CATEGORY_COLORS[cat]}`} />
                    <span className="text-slate-600 group-hover:text-slate-900 transition-colors uppercase text-xs font-semibold tracking-tight">{cat}</span>
                  </div>
                  <span className="text-slate-400 text-xs font-mono">{count} projects</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Assets', value: stats.totalAssets, color: 'text-indigo-600', bg: 'bg-indigo-50 border-indigo-100' },
            { label: 'Industries', value: stats.industries, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100' },
            { label: 'Technologies', value: stats.technologies + '+', color: 'text-orange-600', bg: 'bg-orange-50 border-orange-100' },
            { label: 'Success', value: stats.success, color: 'text-green-600', bg: 'bg-green-50 border-green-100' },
          ].map((stat, i) => (
            <div key={i} className={`${stat.bg} border rounded-3xl p-6 text-center shadow-sm`}>
              <div className={`text-4xl font-medium mb-1 ${stat.color}`}>{stat.value}</div>
              <div className="text-slate-500 text-sm uppercase tracking-wide font-medium">{stat.label}</div>
            </div>
          ))}
        </section>
      </main>

      {/* Modals & Overlays */}
      <AnimatePresence>
        {selectedAssetForDetails && (
          <DetailsModal 
            asset={selectedAssetForDetails} 
            onClose={() => setSelectedAssetForDetails(null)} 
            onEdit={() => {
              setEditingAsset(selectedAssetForDetails);
              setSelectedAssetForDetails(null);
            }}
          />
        )}
        
        {(showAddForm || editingAsset) && (
          <AssetFormModal 
            asset={editingAsset}
            onClose={() => {
              setShowAddForm(false);
              setEditingAsset(null);
            }}
            onSave={editingAsset ? handleUpdateAsset : handleAddAsset}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

interface IndustryPanelProps {
  industry: Industry;
  assets: Asset[];
  onAssetClick: (a: Asset) => void;
  key?: React.Key;
}

function IndustryPanel({ industry, assets, onAssetClick }: IndustryPanelProps) {
  const getIndustryTheme = (ind: Industry) => {
    switch (ind) {
      case 'Banking': return { bg: 'bg-blue-50', border: 'border-blue-100', text: 'text-blue-900', lightText: 'text-blue-600' };
      case 'Insurance': return { bg: 'bg-orange-50', border: 'border-orange-100', text: 'text-orange-900', lightText: 'text-orange-600' };
      case 'BFSI': return { bg: 'bg-indigo-50', border: 'border-indigo-100', text: 'text-indigo-900', lightText: 'text-indigo-600' };
      case 'Manufacturing': return { bg: 'bg-amber-50', border: 'border-amber-100', text: 'text-amber-900', lightText: 'text-amber-600' };
      case 'Retail': return { bg: 'bg-lime-50', border: 'border-lime-100', text: 'text-lime-900', lightText: 'text-lime-600' };
      case 'Telecom': return { bg: 'bg-emerald-50', border: 'border-emerald-100', text: 'text-emerald-900', lightText: 'text-emerald-600' };
      case 'Construction': return { bg: 'bg-slate-50', border: 'border-slate-100', text: 'text-slate-900', lightText: 'text-slate-600' };
      case 'FinTech': return { bg: 'bg-rose-50', border: 'border-rose-100', text: 'text-rose-900', lightText: 'text-rose-600' };
      case 'ServiceNow GTM': return { bg: 'bg-rose-50', border: 'border-rose-100', text: 'text-rose-900', lightText: 'text-rose-600' };
      default: return { bg: 'bg-slate-50', border: 'border-slate-100', text: 'text-slate-900', lightText: 'text-slate-600' };
    }
  };

  const theme = getIndustryTheme(industry);

  return (
    <motion.div 
      layout
      className={`${theme.bg} ${theme.border} border-2 rounded-3xl p-6 flex flex-col h-full`}
    >
      <div className="text-center mb-6">
        <h3 className={`text-xl font-medium ${theme.text}`}>{industry}</h3>
        <p className={`text-sm ${theme.lightText}`}>{assets.length} Assets</p>
      </div>
      <div className="space-y-3 flex-grow">
        {assets.map(asset => (
          <button
            key={asset.id}
            onClick={() => onAssetClick(asset)}
            className="w-full text-left bg-white border border-slate-200 p-3 rounded-xl hover:border-emerald-300 hover:shadow-md transition-all group flex justify-between items-center"
          >
            <span className="text-sm font-medium text-slate-700 truncate mr-2">
              {asset.name} <span className="text-slate-400 font-normal">{asset.context}</span>
            </span>
            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors flex-shrink-0" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

function TableView({ assets, onEdit, onDelete }: { assets: Asset[], onEdit: (a: Asset) => void, onDelete: (id: string) => void }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
      <table className="w-full text-sm text-left border-collapse">
        <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider font-semibold border-bottom border-slate-200">
          <tr>
            <th className="px-6 py-4">Delivered</th>
            <th className="px-6 py-4">Client/Asset</th>
            <th className="px-6 py-4">Industry</th>
            <th className="px-6 py-4">Modules Used</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {assets.map(asset => (
            <tr key={asset.id} className="hover:bg-slate-50/80 transition-colors group">
              <td className="px-6 py-4 font-mono text-xs whitespace-nowrap text-slate-500">{asset.deliveredDate}</td>
              <td className="px-6 py-4">
                <div className="font-semibold text-slate-900">{asset.name}</div>
                <div className="text-xs text-slate-500">{asset.context}</div>
              </td>
              <td className="px-6 py-4 text-slate-600">{asset.industry}</td>
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-1">
                  {asset.modules.slice(0, 3).map((m, i) => (
                    <span key={i} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-md text-[10px]">
                      {m}
                    </span>
                  ))}
                  {asset.modules.length > 3 && (
                    <span className="text-[10px] text-slate-400 mt-1">+{asset.modules.length - 3} more</span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4 text-right whitespace-nowrap">
                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => onEdit(asset)} className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-emerald-600 border border-transparent hover:border-slate-200">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => onDelete(asset.id)} className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-rose-600 border border-transparent hover:border-slate-200">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DetailsModal({ asset, onClose, onEdit }: { asset: Asset, onClose: () => void, onEdit: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <div className="h-32 bg-emerald-600 relative p-8 flex items-end">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div>
            <div className="text-emerald-100 text-xs font-semibold mb-1 uppercase tracking-widest">{asset.industry}</div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              {asset.name}
              <span className="text-emerald-200 font-normal text-xl">{asset.context}</span>
            </h2>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Info className="w-3 h-3" />
              Key Features
            </h4>
            <p className="text-slate-600 leading-relaxed text-lg">
              {asset.features}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Modules Used</h4>
              <div className="flex flex-wrap gap-2">
                {asset.modules.map((m, i) => (
                  <span key={i} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl text-xs font-semibold">
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Personas</h4>
              <div className="flex flex-wrap gap-2">
                {asset.personas.map((p, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-100 text-slate-600 border border-slate-200 rounded-xl text-xs font-semibold whitespace-nowrap">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Categories</h4>
            <div className="flex flex-wrap gap-3">
              {asset.categories.map((cat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full border ${CATEGORY_COLORS[cat]}`} />
                  <span className="text-xs font-medium text-slate-600 uppercase tracking-tight">{cat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
            <div className="text-xs text-slate-400">
              Delivered: <span className="font-mono text-slate-600">{asset.deliveredDate}</span>
            </div>
            <button 
              onClick={onEdit}
              className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-bold text-xs uppercase tracking-wider px-4 py-2 hover:bg-emerald-50 rounded-xl transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit Asset Details
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function AssetFormModal({ asset, onClose, onSave }: { asset: Asset | null, onClose: () => void, onSave: (a: Asset) => void }) {
  const [formData, setFormData] = useState<Partial<Asset>>(asset || {
    name: '',
    context: '',
    industry: 'Banking',
    features: '',
    modules: [],
    personas: [],
    categories: [],
    deliveredDate: ''
  });

  const [newModule, setNewModule] = useState('');
  const [newPersona, setNewPersona] = useState('');

  const industries: Industry[] = [
    'Banking', 'Insurance', 'BFSI', 'Manufacturing', 'Construction', 
    'Retail', 'Telecom', 'FinTech', 'ServiceNow GTM'
  ];

  const categories: Category[] = [
    'AI & NowAssist', 'Portal Solutions', 'WDF Workflow', 'Document Intelligence',
    'FSO/CSM', 'IntegrationHub', 'CRM Solutions', 'Field Service'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData as Asset,
      id: asset?.id || Math.random().toString(36).substr(2, 9),
    });
  };

  const toggleCategory = (cat: Category) => {
    const current = formData.categories || [];
    setFormData({
      ...formData,
      categories: current.includes(cat) 
        ? current.filter(c => c !== cat) 
        : [...current, cat]
    });
  };

  const addModule = () => {
    if (newModule.trim()) {
      setFormData({
        ...formData,
        modules: [...(formData.modules || []), newModule.trim()]
      });
      setNewModule('');
    }
  };

  const addPersona = () => {
    if (newPersona.trim()) {
      setFormData({
        ...formData,
        personas: [...(formData.personas || []), newPersona.trim()]
      });
      setNewPersona('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">{asset ? 'Edit Asset' : 'Add New Asset'}</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Asset Name</label>
                <input 
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Federal Bank"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Context</label>
                <input 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
                  value={formData.context}
                  onChange={e => setFormData({ ...formData, context: e.target.value })}
                  placeholder="e.g. (Gold Loan)"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Industry</label>
                <select 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
                  value={formData.industry}
                  onChange={e => setFormData({ ...formData, industry: e.target.value as Industry })}
                >
                  {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Delivered Date</label>
                <input 
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all font-mono"
                  value={formData.deliveredDate}
                  onChange={e => setFormData({ ...formData, deliveredDate: e.target.value })}
                  placeholder="Sep-25"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Features Description</label>
              <textarea 
                required
                rows={3}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all resize-none"
                value={formData.features}
                onChange={e => setFormData({ ...formData, features: e.target.value })}
                placeholder="Describe the main features and goals..."
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Modules (Pills)</label>
              <div className="flex gap-2">
                <input 
                  className="flex-grow px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none text-sm transition-all"
                  value={newModule}
                  onChange={e => setNewModule(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addModule())}
                  placeholder="Add module (e.g. AI, Portal)"
                />
                <button type="button" onClick={addModule} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors">
                  <PlusCircle className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.modules?.map((m, i) => (
                  <span key={i} className="group px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                    {m}
                    <button type="button" onClick={() => setFormData({ ...formData, modules: formData.modules?.filter((_, index) => index !== i) })}>
                      <X className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Personas</label>
              <div className="flex gap-2">
                <input 
                  className="flex-grow px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:outline-none text-sm transition-all"
                  value={newPersona}
                  onChange={e => setNewPersona(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), addPersona())}
                  placeholder="Add persona (e.g. Admin, Customer)"
                />
                <button type="button" onClick={addPersona} className="p-2.5 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-colors">
                  <PlusCircle className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.personas?.map((p, i) => (
                  <span key={i} className="group px-3 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                    {p}
                    <button type="button" onClick={() => setFormData({ ...formData, personas: formData.personas?.filter((_, index) => index !== i) })}>
                      <X className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Key Feature Categories</label>
              <div className="grid grid-cols-2 gap-2">
                {categories.map(cat => {
                  const isSelected = formData.categories?.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-[10px] font-bold uppercase tracking-tight transition-all text-left ${isSelected ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'}`}
                    >
                      <div className={`w-3 h-3 rounded-full ${isSelected ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex gap-3">
              <button 
                type="button" 
                onClick={onClose}
                className="flex-grow px-6 py-3 bg-slate-100 text-slate-600 font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="flex-[2] px-6 py-3 bg-emerald-600 text-white font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-emerald-700 transition-all shadow-md active:scale-[0.98]"
              >
                {asset ? 'Update Asset' : 'Create Asset'}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
