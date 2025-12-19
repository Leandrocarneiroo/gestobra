import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  Menu, 
  X, 
  LogOut, 
  Plus, 
  TrendingUp, 
  AlertCircle,
  Calendar,
  Filter,
  Download,
  CheckCircle,
  ArrowRight,
  // Fix: Added missing icons from lucide-react to resolve "Cannot find name" errors
  Package,
  Building2,
  Wrench,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { User, Material, ConstructionSite, InventoryItem, Movement, MovementType, MaintenanceItem } from './types';
import { NAVIGATION_ITEMS, ROLE_PERMISSIONS, CATEGORY_LABELS } from './constants';
import { SignaturePad } from './components/SignaturePad';
import { getStockInsights } from './services/geminiService';

// --- MOCK DATA ---
const MOCK_USER: User = { id: 'u1', name: 'Eng. Ricardo Silva', email: 'ricardo@construstock.com', role: 'ADMIN' };
const MOCK_SITES: ConstructionSite[] = [
  { id: 'W1', name: 'Almoxarifado Central', address: 'Av. Industrial, 500' },
  { id: 'O1', name: 'Edifício Horizon', address: 'Rua das Flores, 120' },
  { id: 'O2', name: 'Residencial Aurora', address: 'Al. dos Anjos, 45' },
];
const MOCK_MATERIALS: Material[] = [
  { id: 'M1', name: 'Cimento CP-II 50kg', category: 'BASIC', sku: 'CIM-001', unit: 'Saco', isAsset: false },
  { id: 'M2', name: 'Vergalhão 10mm 12m', category: 'BASIC', sku: 'ACO-010', unit: 'Barra', isAsset: false },
  { id: 'M3', name: 'Fio Flexível 2.5mm 100m', category: 'ELECTRICAL', sku: 'ELE-002', unit: 'Rolo', isAsset: false },
  { id: 'M4', name: 'Betoneira 400L', category: 'TOOLS', sku: 'FER-001', unit: 'Unid', isAsset: true },
  { id: 'M5', name: 'Furadeira de Impacto', category: 'TOOLS', sku: 'FER-002', unit: 'Unid', isAsset: true },
];
const INITIAL_INVENTORY: InventoryItem[] = [
  { materialId: 'M1', siteId: 'W1', quantity: 200, availableForTransfer: 150 },
  { materialId: 'M1', siteId: 'O1', quantity: 45, availableForTransfer: 0 },
  { materialId: 'M2', siteId: 'W1', quantity: 500, availableForTransfer: 400 },
  { materialId: 'M3', siteId: 'W1', quantity: 20, availableForTransfer: 10 },
  { materialId: 'M4', siteId: 'O1', quantity: 1, availableForTransfer: 0 },
];
const INITIAL_MOVEMENTS: Movement[] = [
  { id: 'MOV1', timestamp: new Date().toISOString(), type: 'ENTRY', materialId: 'M1', fromSiteId: 'VENDOR', toSiteId: 'W1', quantity: 100, responsibleId: 'u1', notes: 'Compra inicial', inspectionPassed: true },
  { id: 'MOV2', timestamp: new Date().toISOString(), type: 'TRANSFER', materialId: 'M1', fromSiteId: 'W1', toSiteId: 'O1', quantity: 50, responsibleId: 'u1', notes: 'Abastecimento obra Horizon', inspectionPassed: true },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

// --- COMPONENTS ---

const DashboardView = ({ inventory, materials, aiInsight }: any) => {
  const stockByCategory = useMemo(() => {
    return materials.map((m: any) => ({
      name: m.name,
      value: inventory.filter((i: any) => i.materialId === m.id).reduce((acc: any, curr: any) => acc + curr.quantity, 0)
    }));
  }, [inventory, materials]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total de Itens', val: materials.length, icon: <Package className="text-blue-600" />, trend: '+2% este mês' },
          { label: 'Obras Ativas', val: MOCK_SITES.length - 1, icon: <Building2 className="text-emerald-600" />, trend: 'Estável' },
          { label: 'Movimentações Hoje', val: 12, icon: <TrendingUp className="text-amber-600" />, trend: '+15%' },
          { label: 'Itens em Manutenção', val: 3, icon: <AlertCircle className="text-red-600" />, trend: 'Atenção' },
        ].map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-gray-50 rounded-lg">{card.icon}</div>
              <span className="text-xs font-medium text-gray-400">{card.trend}</span>
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-500">{card.label}</h3>
              <p className="text-2xl font-bold text-gray-900">{card.val}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <TrendingUp size={18} /> Fluxo de Estoque Principal
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockByCategory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={10} />
                <YAxis fontSize={10} />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-blue-600 p-6 rounded-xl shadow-lg text-white">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={18} /> Insights Inteligentes (AI)
          </h3>
          <div className="prose prose-invert prose-sm">
            {aiInsight ? (
              <div dangerouslySetInnerHTML={{ __html: aiInsight.replace(/\n/g, '<br/>') }} />
            ) : (
              <p className="italic opacity-80">Carregando insights...</p>
            )}
          </div>
          <button className="mt-6 w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors border border-white/30">
            Atualizar Relatório de IA
          </button>
        </div>
      </div>
    </div>
  );
};

const InventoryView = ({ inventory, materials, sites }: any) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSite, setFilterSite] = useState('ALL');

  const filteredItems = useMemo(() => {
    return inventory.filter((item: any) => {
      const mat = materials.find((m: any) => m.id === item.materialId);
      const matchesSearch = mat?.name.toLowerCase().includes(searchTerm.toLowerCase()) || mat?.sku.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSite = filterSite === 'ALL' || item.siteId === filterSite;
      return matchesSearch && matchesSite;
    });
  }, [inventory, materials, searchTerm, filterSite]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-800">Estoque Geral</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar material ou SKU..." 
              className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filterSite}
            onChange={(e) => setFilterSite(e.target.value)}
          >
            <option value="ALL">Todas as Obras</option>
            {sites.map((s: any) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs font-semibold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Item / SKU</th>
              <th className="px-6 py-4">Obra / Local</th>
              <th className="px-6 py-4">Categoria</th>
              <th className="px-6 py-4">Quantidade</th>
              <th className="px-6 py-4">Disponível p/ Transf.</th>
              <th className="px-6 py-4 text-center">Patrimônio</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {filteredItems.map((item: any, i: number) => {
              const mat = materials.find((m: any) => m.id === item.materialId);
              const site = sites.find((s: any) => s.id === item.siteId);
              return (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{mat?.name}</div>
                    <div className="text-xs text-gray-400">{mat?.sku}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{site?.name || 'Local Desconhecido'}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-md text-xs font-medium">
                      {CATEGORY_LABELS[mat?.category as keyof typeof CATEGORY_LABELS]}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-700">{item.quantity} {mat?.unit}</td>
                  <td className="px-6 py-4 text-emerald-600">{item.availableForTransfer} {mat?.unit}</td>
                  <td className="px-6 py-4 text-center">
                    {mat?.isAsset ? (
                      <CheckCircle className="inline-block text-emerald-500" size={16} />
                    ) : (
                      <span className="text-gray-300">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const MovementForm = ({ materials, sites, onMove }: any) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: 'ENTRY' as MovementType,
    materialId: '',
    fromSiteId: 'VENDOR',
    toSiteId: 'W1',
    quantity: 0,
    inspectionPassed: false,
    notes: '',
    signature: ''
  });

  const handleSubmit = () => {
    onMove(formData);
    setStep(1);
    setFormData({
      type: 'ENTRY',
      materialId: '',
      fromSiteId: 'VENDOR',
      toSiteId: 'W1',
      quantity: 0,
      inspectionPassed: false,
      notes: '',
      signature: ''
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-gray-800">Nova Movimentação</h2>
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-2 w-12 rounded-full ${step >= i ? 'bg-blue-600' : 'bg-gray-100'}`} />
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Tipo</label>
              <select 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value as MovementType})}
              >
                <option value="ENTRY">Entrada (Compra/Forn.)</option>
                <option value="TRANSFER">Transferência p/ Obra</option>
                <option value="EXIT">Saída p/ Consumo</option>
                <option value="MAINTENANCE_IN">Envio para Manutenção</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Material</label>
              <select 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={formData.materialId}
                onChange={(e) => setFormData({...formData, materialId: e.target.value})}
              >
                <option value="">Selecione...</option>
                {materials.map((m: any) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
          </div>
          <button 
            disabled={!formData.materialId}
            onClick={() => setStep(2)}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all"
          >
            Próximo <ArrowRight size={18} />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Origem</label>
              <select 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={formData.fromSiteId}
                onChange={(e) => setFormData({...formData, fromSiteId: e.target.value})}
              >
                <option value="VENDOR">Fornecedor Externo</option>
                {sites.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Destino</label>
              <select 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={formData.toSiteId}
                onChange={(e) => setFormData({...formData, toSiteId: e.target.value})}
              >
                {sites.map((s: any) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Quantidade</label>
              <input 
                type="number" 
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: Number(e.target.value)})}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-lg border border-amber-100">
            <input 
              type="checkbox" 
              checked={formData.inspectionPassed}
              onChange={(e) => setFormData({...formData, inspectionPassed: e.target.checked})}
              className="w-4 h-4 rounded text-amber-600"
            />
            <label className="text-sm font-medium text-amber-800">Item Inspecionado e Íntegro</label>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep(1)} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-lg font-bold">Voltar</button>
            <button onClick={() => setStep(3)} className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-bold">Próximo</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Assinatura Digital de Recebimento</label>
            <SignaturePad onSave={(sig) => setFormData({...formData, signature: sig})} onClear={() => setFormData({...formData, signature: ''})} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Observações Adicionais</label>
            <textarea 
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm min-h-[80px]"
              placeholder="Ex: Nota fiscal anexa, observação de entrega..."
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
            />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep(2)} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-lg font-bold">Voltar</button>
            <button 
              onClick={handleSubmit} 
              disabled={!formData.signature && formData.type !== 'ENTRY'}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-lg font-bold"
            >
              Confirmar Registro
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- MAIN APP COMPONENT ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [movements, setMovements] = useState<Movement[]>(INITIAL_MOVEMENTS);
  const [aiInsight, setAiInsight] = useState<string>('');

  useEffect(() => {
    const fetchInsights = async () => {
      const insight = await getStockInsights(MOCK_MATERIALS, inventory, movements);
      setAiInsight(insight);
    };
    fetchInsights();
  }, [inventory, movements]);

  const handleMovement = (data: any) => {
    const newMovement: Movement = {
      id: `MOV${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: data.type,
      materialId: data.materialId,
      fromSiteId: data.fromSiteId,
      toSiteId: data.toSiteId,
      quantity: data.quantity,
      responsibleId: MOCK_USER.id,
      notes: data.notes,
      signature: data.signature,
      inspectionPassed: data.inspectionPassed
    };

    setMovements(prev => [newMovement, ...prev]);

    // Simple Inventory Update logic
    setInventory(prev => {
      const next = [...prev];
      
      // Update destination
      const destIndex = next.findIndex(i => i.materialId === data.materialId && i.siteId === data.toSiteId);
      if (destIndex > -1) {
        next[destIndex].quantity += data.quantity;
      } else if (data.toSiteId) {
        next.push({ materialId: data.materialId, siteId: data.toSiteId, quantity: data.quantity, availableForTransfer: 0 });
      }

      // Update source
      const srcIndex = next.findIndex(i => i.materialId === data.materialId && i.siteId === data.fromSiteId);
      if (srcIndex > -1) {
        next[srcIndex].quantity -= data.quantity;
      }

      return next;
    });

    setActiveTab('inventory');
    alert('Movimentação registrada com sucesso!');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Overlay */}
      {!isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(true)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">C</div>
            <h1 className="text-lg font-bold tracking-tight">ConstruStock <span className="text-blue-400">Pro</span></h1>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                  ${activeTab === item.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'text-gray-400 hover:text-white hover:bg-white/5'}
                `}
              >
                {item.icon}
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-white/5">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-xs font-bold text-white uppercase">RS</div>
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-semibold truncate">{MOCK_USER.name}</p>
                <p className="text-[10px] text-gray-500 truncate">{MOCK_USER.email}</p>
              </div>
              <LogOut size={16} className="text-gray-500 hover:text-red-400 cursor-pointer" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
              onClick={() => setSidebarOpen(!isSidebarOpen)}
            >
              <Menu size={20} />
            </button>
            <h2 className="text-gray-800 font-semibold capitalize hidden md:block">
              {NAVIGATION_ITEMS.find(n => n.id === activeTab)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-gray-600 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold shadow-sm shadow-blue-200 transition-colors" onClick={() => setActiveTab('movements')}>
              <Plus size={18} /> <span className="hidden sm:inline">Nova Movimentação</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <DashboardView inventory={inventory} materials={MOCK_MATERIALS} aiInsight={aiInsight} />}
            {activeTab === 'inventory' && <InventoryView inventory={inventory} materials={MOCK_MATERIALS} sites={MOCK_SITES} />}
            {activeTab === 'movements' && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <MovementForm materials={MOCK_MATERIALS} sites={MOCK_SITES} onMove={handleMovement} />
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Últimos Registros</h3>
                  <div className="space-y-4">
                    {movements.map((m, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                        <div className={`p-2 rounded-lg ${
                          m.type === 'ENTRY' ? 'bg-emerald-100 text-emerald-600' : 
                          m.type === 'TRANSFER' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'
                        }`}>
                          <ArrowRight size={20} className={m.type === 'ENTRY' ? '-rotate-90' : 'rotate-0'} />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-gray-800">{MOCK_MATERIALS.find(mat => mat.id === m.materialId)?.name}</h4>
                            <span className="text-[10px] text-gray-400">{new Date(m.timestamp).toLocaleString()}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            Qtd: {m.quantity} • De: {MOCK_SITES.find(s => s.id === m.fromSiteId)?.name || 'Fornecedor'} • Para: {MOCK_SITES.find(s => s.id === m.toSiteId)?.name}
                          </p>
                          {m.signature && (
                            <div className="mt-2 text-[10px] flex items-center gap-1 text-emerald-600 font-bold uppercase">
                              <CheckCircle size={12} /> Assinatura Digital Verificada
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'sites' && (
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {MOCK_SITES.map(site => (
                    <div key={site.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Building2 size={24} /></div>
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-[10px] font-bold uppercase tracking-wider">
                          ID: {site.id}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{site.name}</h3>
                      <p className="text-sm text-gray-400 mb-6">{site.address}</p>
                      <div className="space-y-3">
                         <div className="flex justify-between text-sm">
                           <span className="text-gray-500">Total de Itens</span>
                           <span className="font-semibold">{inventory.filter(i => i.siteId === site.id).length}</span>
                         </div>
                         <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                           <div className="h-full bg-blue-500 rounded-full w-[65%]"></div>
                         </div>
                         <button onClick={() => setActiveTab('inventory')} className="w-full mt-2 py-2 text-blue-600 text-sm font-semibold hover:bg-blue-50 rounded-lg transition-colors">
                            Ver Estoque Detalhado
                         </button>
                      </div>
                    </div>
                  ))}
               </div>
            )}
            {activeTab === 'maintenance' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                 <div className="inline-flex p-4 bg-orange-50 text-orange-600 rounded-full mb-4"><Wrench size={48} /></div>
                 <h2 className="text-2xl font-bold text-gray-800 mb-2">Controle de Manutenção e Patrimônio</h2>
                 <p className="text-gray-500 max-w-md mx-auto mb-8">
                   Gerencie itens danificados, envie ferramentas para reparo e acompanhe o status de recuperação do seu patrimônio de obra.
                 </p>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto text-left">
                    <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                       <h4 className="text-sm font-bold text-red-800 mb-1">Danificados</h4>
                       <p className="text-2xl font-bold text-red-600">3</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                       <h4 className="text-sm font-bold text-orange-800 mb-1">Em Reparo</h4>
                       <p className="text-2xl font-bold text-orange-600">1</p>
                    </div>
                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                       <h4 className="text-sm font-bold text-emerald-800 mb-1">Recuperados</h4>
                       <p className="text-2xl font-bold text-emerald-600">12</p>
                    </div>
                 </div>
              </div>
            )}
            {activeTab === 'reports' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg"><BarChart3 size={24} /></div>
                    <div>
                      <h2 className="text-lg font-bold text-gray-800">Relatórios Gerenciais</h2>
                      <p className="text-sm text-gray-400">Gere análises de consumo e movimentação</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-semibold transition-colors">
                      <Filter size={18} /> Filtros
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-sm font-semibold shadow-sm transition-colors">
                      <Download size={18} /> Exportar PDF
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-4">Consumo por Categoria</h3>
                    <div className="h-64">
                       <ResponsiveContainer width="100%" height="100%">
                         <PieChart>
                           <Pie 
                             data={[
                               {name: 'Básico', value: 400},
                               {name: 'Elétrico', value: 300},
                               {name: 'Hidráulico', value: 300},
                               {name: 'Ferramentas', value: 200},
                             ]} 
                             innerRadius={60} 
                             outerRadius={80} 
                             paddingAngle={5} 
                             dataKey="value"
                           >
                             {COLORS.map((color, index) => <Cell key={`cell-${index}`} fill={color} />)}
                           </Pie>
                           <Tooltip />
                         </PieChart>
                       </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-4">Histórico Mensal de Perdas</h3>
                    <div className="h-64">
                       <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={[
                            {month: 'Jan', loss: 4},
                            {month: 'Fev', loss: 7},
                            {month: 'Mar', loss: 2},
                            {month: 'Abr', loss: 5},
                          ]}>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} />
                             <XAxis dataKey="month" fontSize={12} />
                             <YAxis fontSize={12} />
                             <Tooltip />
                             <Bar dataKey="loss" fill="#ef4444" radius={[4, 4, 0, 0]} />
                          </BarChart>
                       </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
