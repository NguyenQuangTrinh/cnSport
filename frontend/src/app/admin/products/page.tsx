'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Plus, 
  Filter, 
  RotateCcw, 
  Eye, 
  Edit3, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  TrendingUp, 
  AlertTriangle, 
  Box, 
  Rocket,
  Loader2
} from 'lucide-react';
import { Product, ProductCategory, ProductStatus } from '@/types/product';
import { useTranslation } from '@/hooks/useTranslation';
import { toast } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function AdminProductPage() {
  const t = useTranslation();
  const lang = useSelector((state: RootState) => state.ui.language);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchProducts();
  }, [categoryFilter, statusFilter]);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const query = new URLSearchParams();
      if (categoryFilter !== 'All Categories') query.append('category', categoryFilter);
      if (statusFilter !== 'All') query.append('status', statusFilter);

      const response = await fetch(`http://localhost:8080/api/v1/products?${query.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      
      const data = await response.json();
      setProducts(data || []);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    try {
      const response = await fetch(`http://localhost:8080/api/v1/products/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (response.ok) {
        toast.success(lang === 'vi' ? 'Đã xóa sản phẩm thành công' : 'Product deleted successfully');
        fetchProducts();
      } else {
        const err = await response.json();
        throw new Error(err.error || 'Delete failed');
      }
    } catch (err: any) {
      console.error('Delete failed:', err);
      toast.error(err.message || 'Delete operation failed');
    }
  };

  return (
    <div className="flex flex-col animate-in fade-in duration-700">
      {/* Editorial Header Section */}
      <div className="p-8 lg:p-12 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">{t.admin.products.title}</span>
            <h2 className="text-4xl lg:text-5xl font-black text-slate-800 tracking-tighter leading-none mb-4">
              {t.admin.products.subTitle.split('.')[0]}.<br /><span className="text-primary italic">{t.admin.products.subTitle.split('.')[1]}</span>
            </h2>
            <p className="text-slate-500 font-medium text-lg leading-relaxed">
              {t.admin.products.description}
            </p>
          </div>
          <div>
            <Link 
              href="/admin/products/create"
              className="bg-gradient-to-br from-primary to-primary-container text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all group"
            >
              <Plus size={20} className="group-hover:rotate-90 transition-transform" />
              {t.admin.products.addNew}
            </Link>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <InventorySummaryCard label={t.admin.products.stats.total} value="1,248" trend="+12% vs last month" isTrending={true} icon={<Box size={24} />} />
          <InventorySummaryCard label={t.admin.products.stats.lowStock} value="24" trend="Immediate Attention" isTrending={false} icon={<AlertTriangle size={24} />} isError={true} />
          <InventorySummaryCard label={t.admin.products.stats.assets} value="88%" trend="Progress" isTrending={true} icon={<TrendingUp size={24} />} hasProgressBar={true} />
          <InventorySummaryCard label={t.admin.products.stats.sync} value={t.admin.products.stats.live} trend="Global Storefronts" isTrending={true} icon={<Rocket size={24} />} isPrimary={true} />
        </div>

        {/* Technical Filter Chips */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full border border-slate-200/50">
            <Filter size={14} className="text-slate-500" />
            <span className="text-xs font-bold text-slate-600">Filters:</span>
          </div>
          
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border-none rounded-full px-6 py-2 text-sm font-bold text-slate-600 focus:ring-2 focus:ring-primary/20 cursor-pointer shadow-sm appearance-none outline-none"
          >
            <option value="All Categories">{t.admin.products.filters.allCategories}</option>
            {Object.values(ProductCategory).map((cat) => (
              <option key={cat} value={cat}>{(t.home.categories as any)[cat.toLowerCase()] || cat}</option>
            ))}
          </select>

          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border-none rounded-full px-6 py-2 text-sm font-bold text-slate-600 focus:ring-2 focus:ring-primary/20 cursor-pointer shadow-sm appearance-none outline-none"
          >
            <option value="All">{t.admin.products.filters.all} {t.admin.products.table.status}</option>
            <option value={ProductStatus.ACTIVE}>{t.admin.products.stats.live.toUpperCase()}</option>
            <option value={ProductStatus.INACTIVE}>INACTIVE</option>
            <option value={ProductStatus.DRAFT}>DRAFT</option>
          </select>

          <button 
            onClick={() => { setCategoryFilter('All Categories'); setStatusFilter('All'); }}
            className="ml-auto text-xs font-bold text-primary hover:underline flex items-center gap-1 group"
          >
            <RotateCcw size={14} className="group-hover:-rotate-90 transition-transform" />
            {t.admin.products.filters.allCategories.includes('Tất cả') ? 'Đặt lại' : 'Reset All'}
          </button>
        </div>

        {/* Product Table Ledger */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/50 shadow-sm mb-12 relative min-h-[400px]">
          {isLoading && (
            <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center">
               <div className="flex flex-col items-center gap-4 text-primary">
                 <Loader2 className="animate-spin" size={48} />
                 <span className="text-[10px] font-black uppercase tracking-[0.3em]">{t.admin.products.stats.sync}...</span>
               </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/30">
                  <th className="p-6 text-[10px] font-black text-slate-400 tracking-widest uppercase">{t.admin.products.table.image}</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 tracking-widest uppercase">{t.admin.products.table.nameSku}</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 tracking-widest uppercase">{t.admin.products.table.category}</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 tracking-widest uppercase">{t.admin.products.table.price}</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 tracking-widest uppercase">{t.admin.products.table.stock}</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 tracking-widest uppercase">{t.admin.products.table.status}</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 tracking-widest uppercase text-right">{t.admin.products.table.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {!isLoading && products.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-20 text-center">
                       <span className="text-slate-300 font-bold uppercase tracking-widest text-xs">No records detected in this cluster.</span>
                    </td>
                  </tr>
                )}
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="p-6">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-200/50 p-1 group-hover:scale-110 transition-transform">
                        <img 
                          src={product.image || 'https://lh3.googleusercontent.com/d/1vN_N1qI1L_I1L_I1L_I1L_I1L_I1L_I1'} 
                          alt={product.name} 
                          className="w-full h-full object-contain" 
                        />
                      </div>
                    </td>
                    <td className="p-6">
                      <div>
                        <p className="font-bold text-slate-800 text-base group-hover:text-primary transition-colors">{product.name}</p>
                        <p className="text-[10px] font-black text-slate-400 font-mono tracking-wider">{product.sku}</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="bg-slate-100 text-slate-600 text-[10px] font-black uppercase px-3 py-1.5 rounded-lg border border-slate-200/50">
                        {(t.home.categories as any)[product.category.toLowerCase()] || product.category}
                      </span>
                    </td>
                    <td className="p-6 font-black text-slate-800 tabular-nums">
                      ${product.price}
                    </td>
                    <td className="p-6 min-w-[200px]">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${
                              (product.stock / (product.maxStock || 100)) < 0.2 ? 'bg-error shadow-error/20' : 'bg-primary'
                            }`}
                            style={{ width: `${(product.stock / (product.maxStock || 100)) * 100}%` }}
                          ></div>
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-tighter ${
                          (product.stock / (product.maxStock || 100)) < 0.2 ? 'text-error' : 'text-slate-600'
                        }`}>
                          {product.stock} {t.admin.products.filters.allCategories.includes('Tất cả') ? 'Sản phẩm' : 'Units'}
                        </span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          product.status === ProductStatus.ACTIVE ? 'bg-primary animate-pulse' : 'bg-slate-300'
                        }`}></span>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${
                          product.status === ProductStatus.ACTIVE ? 'text-primary' : 'text-slate-400'
                        }`}>
                          {product.status === ProductStatus.ACTIVE ? t.admin.products.stats.live : product.status}
                        </span>
                      </div>
                    </td>
                    <td className="p-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                        <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-primary transition-colors" title="Preview">
                          <Eye size={18} />
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-primary transition-colors" title="Edit">
                          <Edit3 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="p-2 hover:bg-red-50 rounded-lg text-slate-400 hover:text-error transition-colors" 
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Footer */}
          <div className="px-8 py-6 flex items-center justify-between border-t border-slate-100 bg-slate-50/20">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              {t.admin.products.filters.allCategories.includes('Tất cả') ? `Hiển thị ${products.length} Sản phẩm` : `Showing ${products.length} Products`}
            </span>
            <div className="flex gap-2">
              <button className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200/50 hover:bg-white text-slate-400 transition-all">
                <ChevronLeft size={16} />
              </button>
              <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary text-white font-black text-xs shadow-lg shadow-primary/20">1</button>
              <button className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200/50 hover:bg-white text-slate-400 transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InventorySummaryCard({ label, value, trend, isTrending, icon, isError, hasProgressBar, isPrimary }: any) {
  return (
    <div className={`p-8 rounded-[2rem] border transition-all duration-500 relative overflow-hidden group ${
      isPrimary ? 'bg-primary border-primary shadow-2xl shadow-primary/20' : 
      'bg-white border-slate-200/50 hover:shadow-xl hover:shadow-primary/5'
    }`}>
      <div className={`absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform duration-700 ${
        isPrimary ? 'text-white' : 'text-slate-800'
      }`}>
        {icon}
      </div>
      <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${
        isPrimary ? 'text-white/70' : 'text-slate-400'
      }`}>{label}</p>
      <h4 className={`text-3xl font-black tracking-tighter ${
        isPrimary ? 'text-white' : isError ? 'text-error' : 'text-slate-800'
      }`}>{value}</h4>
      
      {hasProgressBar && (
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
          <div className="bg-primary h-full rounded-full" style={{ width: value }}></div>
        </div>
      )}
      
      <div className="flex items-center gap-1 mt-3">
        {isTrending && !hasProgressBar && <TrendingUp size={14} className={isPrimary ? 'text-white/60' : 'text-primary'} />}
        <span className={`text-[10px] font-black uppercase tracking-widest ${
          isPrimary ? 'text-white/60' : isError ? 'text-error/80' : 'text-primary'
        }`}>{trend}</span>
      </div>
    </div>
  );
}
