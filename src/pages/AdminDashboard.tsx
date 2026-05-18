import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Music,
  ShoppingBag,
  Users,
  BarChart3,
  Bot,
  Settings,
  Upload,
  Plus,
  Edit,
  Trash2,
  Tag,
  DollarSign,
  Package,
  Activity,
  CalendarClock } from
'lucide-react';
export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showContentForm, setShowContentForm] = useState(false);
  const [showMerchForm, setShowMerchForm] = useState(false);
  const tabs = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard
  },
  {
    id: 'content',
    label: 'Content Manager',
    icon: Music
  },
  {
    id: 'merch',
    label: 'Merch Store',
    icon: ShoppingBag
  },
  {
    id: 'traffic',
    label: 'Traffic & Analytics',
    icon: BarChart3
  },
  {
    id: 'ai',
    label: 'AI Agent',
    icon: Bot
  }];

  return (
    <div className="min-h-screen bg-fw-black text-fw-white flex flex-col md:flex-row selection:bg-fw-red selection:text-fw-white">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r border-fw-white/10 bg-fw-darker flex-col flex-shrink-0">
        <div className="p-6 border-b border-fw-white/10">
          <a
            href="/"
            className="font-display text-xl tracking-tighter uppercase flex items-center gap-2">
            
            <span className="text-fw-white">4MR</span>
            <span className="text-fw-gold">ADMIN</span>
          </a>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-bold uppercase tracking-wider ${isActive ? 'bg-fw-red text-fw-white' : 'text-fw-white/50 hover:bg-fw-white/5 hover:text-fw-white'}`}>
                
                <Icon size={18} />
                {tab.label}
              </button>);

          })}
        </nav>
        <div className="p-4 border-t border-fw-white/10">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-fw-white/50 hover:text-fw-white transition-colors text-sm font-bold uppercase tracking-wider">
            <Settings size={18} />
            Settings
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="md:hidden sticky top-0 z-30 bg-fw-darker/95 backdrop-blur-md border-b border-fw-white/10 px-4 py-3 flex items-center justify-between">
        <a
          href="/"
          className="font-display text-lg tracking-tighter uppercase flex items-center gap-1.5">
          
          <span className="text-fw-white">4MR</span>
          <span className="text-fw-gold">ADMIN</span>
        </a>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-fw-white/10 flex items-center justify-center">
            <Users size={14} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-28 md:pb-8 min-w-0">
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8 md:mb-12">
          <h1 className="font-display text-2xl md:text-4xl uppercase">
            {tabs.find((t) => t.id === activeTab)?.label}
          </h1>
          <div className="hidden md:flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-fw-white/10 flex items-center justify-center">
              <Users size={18} />
            </div>
            <span className="font-bold uppercase tracking-wider text-sm">
              Frank White
            </span>
          </div>
        </header>

        {/* Tab Content */}
        {activeTab === 'overview' &&
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <div className="glass p-4 md:p-6 rounded-xl border-fw-white/10">
              <h3 className="text-fw-white/50 text-xs md:text-sm font-bold uppercase tracking-wider mb-2">
                Total Streams
              </h3>
              <p className="font-display text-3xl md:text-4xl text-fw-white">
                2.4M
              </p>
              <span className="text-green-500 text-sm">+12% this week</span>
            </div>
            <div className="glass p-6 rounded-xl border-fw-white/10">
              <h3 className="text-fw-white/50 text-sm font-bold uppercase tracking-wider mb-2">
                Merch Sales
              </h3>
              <p className="font-display text-4xl text-fw-gold">KSh 845K</p>
              <span className="text-green-500 text-sm">+5% this week</span>
            </div>
            <div className="glass p-6 rounded-xl border-fw-white/10">
              <h3 className="text-fw-white/50 text-sm font-bold uppercase tracking-wider mb-2">
                Active Supporters
              </h3>
              <p className="font-display text-4xl text-fw-red">12,847</p>
              <span className="text-green-500 text-sm">+142 new today</span>
            </div>
          </div>
        }

        {activeTab === 'content' &&
        <div className="space-y-6">
            {!showContentForm ?
          <>
                {/* Automated Uploads Queue */}
                <div className="glass p-6 rounded-xl border-fw-gold/30 bg-fw-gold/5 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <CalendarClock className="text-fw-gold" size={24} />
                    <h3 className="font-display text-xl uppercase text-fw-gold">
                      Automated Upload Queue
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-fw-black/50 rounded border border-fw-white/10">
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-fw-gold animate-pulse" />
                        <span className="font-bold text-sm">
                          "Street Code" Official Video
                        </span>
                      </div>
                      <span className="text-xs text-fw-white/50 uppercase tracking-wider">
                        Scheduled: Friday 6:00 PM EAT
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-fw-black/50 rounded border border-fw-white/10">
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-fw-white/30" />
                        <span className="font-bold text-sm">
                          Studio Sessions Vol. 2
                        </span>
                      </div>
                      <span className="text-xs text-fw-white/50 uppercase tracking-wider">
                        Scheduled: Next Tuesday 12:00 PM EAT
                      </span>
                    </div>
                  </div>
                </div>

                <div className="glass p-8 rounded-xl border-fw-white/10">
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="font-display text-2xl uppercase">
                      Manage Tracks & Videos
                    </h2>
                    <button
                  onClick={() => setShowContentForm(true)}
                  className="px-4 py-2 bg-fw-white text-fw-black font-bold uppercase tracking-wider text-sm flex items-center gap-2 hover:bg-fw-red hover:text-fw-white transition-colors">
                  
                      <Upload size={16} /> Upload New
                    </button>
                  </div>
                  <div className="border border-fw-white/10 rounded-lg overflow-x-auto -mx-2 md:mx-0">
                    <table className="w-full text-left min-w-[600px]">
                      <thead className="bg-fw-white/5 border-b border-fw-white/10">
                        <tr>
                          <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50">
                            Title
                          </th>
                          <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50">
                            Type
                          </th>
                          <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50">
                            Streams/Views
                          </th>
                          <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50">
                            Status
                          </th>
                          <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50 text-right">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-fw-white/10">
                        <tr>
                          <td className="p-4 font-bold">Hustle & Pray</td>
                          <td className="p-4 text-fw-white/70">Audio</td>
                          <td className="p-4">1.2M</td>
                          <td className="p-4">
                            <span className="text-green-500 text-xs uppercase tracking-wider border border-green-500/30 px-2 py-1 rounded">
                              Published
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <button className="text-fw-white/50 hover:text-fw-white mr-3">
                              <Edit size={16} />
                            </button>
                            <button className="text-fw-white/50 hover:text-fw-red">
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td className="p-4 font-bold">
                            Nairobi Nights Visualizer
                          </td>
                          <td className="p-4 text-fw-white/70">Video</td>
                          <td className="p-4">890K</td>
                          <td className="p-4">
                            <span className="text-green-500 text-xs uppercase tracking-wider border border-green-500/30 px-2 py-1 rounded">
                              Published
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <button className="text-fw-white/50 hover:text-fw-white mr-3">
                              <Edit size={16} />
                            </button>
                            <button className="text-fw-white/50 hover:text-fw-red">
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </> :

          <div className="glass p-8 rounded-xl border-fw-white/10">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="font-display text-2xl uppercase">
                    Upload Content
                  </h2>
                  <button
                onClick={() => setShowContentForm(false)}
                className="text-fw-white/50 hover:text-fw-white text-sm font-bold uppercase tracking-wider">
                
                    Cancel
                  </button>
                </div>

                <form
              className="space-y-6"
              onSubmit={(e) => e.preventDefault()}>
              
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                        Title
                      </label>
                      <input
                    type="text"
                    className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-red"
                    placeholder="Track or Video Title" />
                  
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                        Artist / Features
                      </label>
                      <input
                    type="text"
                    defaultValue="4Mr Frank White"
                    className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-red" />
                  
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                        Genre
                      </label>
                      <select className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-red appearance-none">
                        <option>Afro-Swing</option>
                        <option>Afrobeats</option>
                        <option>Hip Hop</option>
                        <option>R&B</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                        Release Date
                      </label>
                      <input
                    type="date"
                    className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-red" />
                  
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border-2 border-dashed border-fw-white/20 rounded-xl p-8 text-center hover:border-fw-red transition-colors cursor-pointer bg-fw-black/30">
                      <Upload
                    className="mx-auto mb-4 text-fw-white/50"
                    size={32} />
                  
                      <p className="font-bold uppercase tracking-wider text-sm mb-1">
                        Upload Audio/Video File
                      </p>
                      <p className="text-xs text-fw-white/50">
                        MP3, WAV, MP4 up to 500MB
                      </p>
                    </div>
                    <div className="border-2 border-dashed border-fw-white/20 rounded-xl p-8 text-center hover:border-fw-red transition-colors cursor-pointer bg-fw-black/30">
                      <Upload
                    className="mx-auto mb-4 text-fw-white/50"
                    size={32} />
                  
                      <p className="font-bold uppercase tracking-wider text-sm mb-1">
                        Upload Cover Art
                      </p>
                      <p className="text-xs text-fw-white/50">
                        JPG, PNG up to 10MB (3000x3000px)
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                      Lyrics
                    </label>
                    <textarea
                  rows={6}
                  className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-red"
                  placeholder="Paste lyrics here...">
                </textarea>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-4 border-t border-fw-white/10">
                    <button className="px-6 py-3 bg-fw-red text-fw-white font-bold uppercase tracking-wider text-sm rounded hover:bg-fw-white hover:text-fw-black transition-colors">
                      Publish Now
                    </button>
                    <button className="px-6 py-3 bg-fw-gold text-fw-black font-bold uppercase tracking-wider text-sm rounded hover:bg-fw-white transition-colors flex items-center justify-center gap-2">
                      <CalendarClock size={18} /> Schedule Auto-Upload
                    </button>
                    <button className="px-6 py-3 border border-fw-white/20 text-fw-white font-bold uppercase tracking-wider text-sm rounded hover:border-fw-white transition-colors">
                      Save Draft
                    </button>
                  </div>
                </form>
              </div>
          }
          </div>
        }

        {activeTab === 'merch' &&
        <div className="space-y-6">
            {/* Monetary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <div className="glass p-4 rounded-xl border-fw-gold/30 bg-fw-gold/5">
                <div className="flex items-center gap-2 text-fw-gold mb-2">
                  <DollarSign size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Total Revenue
                  </span>
                </div>
                <p className="font-display text-2xl">KSh 1.2M</p>
              </div>
              <div className="glass p-4 rounded-xl border-fw-white/10">
                <div className="flex items-center gap-2 text-fw-white/50 mb-2">
                  <ShoppingBag size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Orders
                  </span>
                </div>
                <p className="font-display text-2xl">342</p>
              </div>
              <div className="glass p-4 rounded-xl border-fw-white/10">
                <div className="flex items-center gap-2 text-fw-white/50 mb-2">
                  <Package size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Inventory Value
                  </span>
                </div>
                <p className="font-display text-2xl">KSh 450K</p>
              </div>
              <div className="glass p-4 rounded-xl border-fw-red/30 bg-fw-red/5">
                <div className="flex items-center gap-2 text-fw-red mb-2">
                  <Activity size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Low Stock Alerts
                  </span>
                </div>
                <p className="font-display text-2xl">2 Items</p>
              </div>
            </div>

            {!showMerchForm ?
          <div className="glass p-8 rounded-xl border-fw-white/10">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="font-display text-2xl uppercase">
                    Merch Inventory
                  </h2>
                  <button
                onClick={() => setShowMerchForm(true)}
                className="px-4 py-2 bg-fw-gold text-fw-black font-bold uppercase tracking-wider text-sm flex items-center gap-2 hover:bg-fw-white transition-colors">
                
                    <Plus size={16} /> Add Product
                  </button>
                </div>
                <div className="border border-fw-white/10 rounded-lg overflow-x-auto -mx-2 md:mx-0">
                  <table className="w-full text-left min-w-[720px]">
                    <thead className="bg-fw-white/5 border-b border-fw-white/10">
                      <tr>
                        <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50">
                          Product
                        </th>
                        <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50">
                          Price
                        </th>
                        <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50">
                          Stock
                        </th>
                        <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50">
                          Status
                        </th>
                        <th className="p-4 font-bold uppercase tracking-wider text-xs text-fw-white/50 text-right">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-fw-white/10">
                      <tr>
                        <td className="p-4 flex items-center gap-3">
                          <div className="w-10 h-10 bg-fw-dark rounded overflow-hidden">
                            <img
                          src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=100&auto=format&fit=crop"
                          className="w-full h-full object-cover" />
                        
                          </div>
                          <span className="font-bold">
                            Heavyweight 'Movement' Hoodie
                          </span>
                        </td>
                        <td className="p-4">KSh 4,500</td>
                        <td className="p-4">
                          <span className="text-fw-white font-bold">45</span>{' '}
                          <span className="text-fw-white/50 text-xs">
                            pieces left
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-green-500 text-xs uppercase tracking-wider border border-green-500/30 px-2 py-1 rounded">
                            Active
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                        className="text-fw-gold hover:text-fw-white mr-3"
                        title="Apply Discount">
                        
                            <Tag size={16} />
                          </button>
                          <button className="text-fw-white/50 hover:text-fw-white mr-3">
                            <Edit size={16} />
                          </button>
                          <button className="text-fw-white/50 hover:text-fw-red">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td className="p-4 flex items-center gap-3">
                          <div className="w-10 h-10 bg-fw-dark rounded overflow-hidden">
                            <img
                          src="https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=100&auto=format&fit=crop"
                          className="w-full h-full object-cover" />
                        
                          </div>
                          <span className="font-bold">
                            Frank White Signature Tee
                          </span>
                        </td>
                        <td className="p-4">KSh 2,500</td>
                        <td className="p-4">
                          <span className="text-fw-red font-bold">8</span>{' '}
                          <span className="text-fw-white/50 text-xs">
                            pieces left
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-fw-red text-xs uppercase tracking-wider border border-fw-red/30 px-2 py-1 rounded">
                            Low Stock
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                        className="text-fw-gold hover:text-fw-white mr-3"
                        title="Apply Discount">
                        
                            <Tag size={16} />
                          </button>
                          <button className="text-fw-white/50 hover:text-fw-white mr-3">
                            <Edit size={16} />
                          </button>
                          <button className="text-fw-white/50 hover:text-fw-red">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div> :

          <div className="glass p-8 rounded-xl border-fw-white/10">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="font-display text-2xl uppercase">
                    Add New Product
                  </h2>
                  <button
                onClick={() => setShowMerchForm(false)}
                className="text-fw-white/50 hover:text-fw-white text-sm font-bold uppercase tracking-wider">
                
                    Cancel
                  </button>
                </div>

                <form
              className="space-y-6"
              onSubmit={(e) => e.preventDefault()}>
              
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <div className="border-2 border-dashed border-fw-white/20 rounded-xl aspect-square flex flex-col items-center justify-center text-center hover:border-fw-gold transition-colors cursor-pointer bg-fw-black/30">
                        <Upload className="mb-4 text-fw-white/50" size={32} />
                        <p className="font-bold uppercase tracking-wider text-sm mb-1">
                          Product Images
                        </p>
                        <p className="text-xs text-fw-white/50">
                          Drag & drop high-res images
                        </p>
                      </div>
                    </div>
                    <div className="md:col-span-2 space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                          Product Name
                        </label>
                        <input
                      type="text"
                      className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-gold"
                      placeholder="e.g. Signature Tour Hoodie" />
                    
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                            Price (KSh)
                          </label>
                          <input
                        type="number"
                        className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-gold"
                        placeholder="0.00" />
                      
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                            Initial Stock
                          </label>
                          <input
                        type="number"
                        className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-gold"
                        placeholder="Quantity" />
                      
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                          Category
                        </label>
                        <select className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-gold appearance-none">
                          <option>T-Shirts</option>
                          <option>Hoodies</option>
                          <option>Headwear</option>
                          <option>Vinyl & Music</option>
                          <option>Accessories</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70">
                      Description
                    </label>
                    <textarea
                  rows={4}
                  className="w-full bg-fw-black border border-fw-white/20 rounded px-4 py-3 text-fw-white focus:outline-none focus:border-fw-gold"
                  placeholder="Product details, material, fit...">
                </textarea>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-4 border-t border-fw-white/10">
                    <button className="px-6 py-3 bg-fw-gold text-fw-black font-bold uppercase tracking-wider text-sm rounded hover:bg-fw-white transition-colors">
                      Save Product
                    </button>
                  </div>
                </form>
              </div>
          }
          </div>
        }

        {activeTab === 'traffic' &&
        <div className="space-y-6">
            <div className="glass p-8 rounded-xl border-fw-white/10">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="font-display text-2xl uppercase flex items-center gap-3">
                    Social Media Scraper Agent <Bot className="text-fw-red" />
                  </h2>
                  <p className="text-sm text-fw-white/60 mt-1">
                    Real-time engagement tracking across platforms
                  </p>
                </div>
                <button className="px-4 py-2 bg-fw-red/20 text-fw-red font-bold uppercase tracking-wider text-sm rounded border border-fw-red/50 flex items-center gap-2">
                  <Activity size={16} /> Sync Now
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-fw-black/50 border border-fw-white/10 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-pink-500/20 text-pink-500 flex items-center justify-center">
                      IG
                    </div>
                    <span className="font-bold uppercase tracking-wider text-sm">
                      Instagram
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">
                        Followers
                      </span>
                      <span className="font-bold">142.5K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">
                        Avg Likes
                      </span>
                      <span className="font-bold">12.4K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">Comments</span>
                      <span className="font-bold">842</span>
                    </div>
                  </div>
                </div>
                <div className="bg-fw-black/50 border border-fw-white/10 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center">
                      YT
                    </div>
                    <span className="font-bold uppercase tracking-wider text-sm">
                      YouTube
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">
                        Subscribers
                      </span>
                      <span className="font-bold">89.2K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">
                        Total Views
                      </span>
                      <span className="font-bold">4.2M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">
                        Likes/Dislikes
                      </span>
                      <span className="font-bold">98% / 2%</span>
                    </div>
                  </div>
                </div>
                <div className="bg-fw-black/50 border border-fw-white/10 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-500 flex items-center justify-center">
                      TK
                    </div>
                    <span className="font-bold uppercase tracking-wider text-sm">
                      TikTok
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">
                        Followers
                      </span>
                      <span className="font-bold">210.8K</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">
                        Total Likes
                      </span>
                      <span className="font-bold">1.8M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-fw-white/50 text-sm">Shares</span>
                      <span className="font-bold">45.2K</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-fw-black/30 border border-fw-white/5 rounded-lg p-6">
                <h3 className="font-bold uppercase tracking-wider text-sm mb-4">
                  Recent Agent Insights
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5" />
                    <p>
                      <span className="font-bold">Trending Audio:</span> Your
                      snippet of "Nairobi Nights" is currently trending on
                      TikTok in Kenya and Nigeria. Consider pushing the official
                      release date forward.
                    </p>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-fw-gold mt-1.5" />
                    <p>
                      <span className="font-bold">Sentiment Analysis:</span> 94%
                      positive sentiment on latest YouTube drop. Top requested
                      feature in comments is a Burna Boy collaboration.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        }

        {activeTab === 'ai' && <AIAgentPanel />}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-fw-darker/95 backdrop-blur-xl border-t border-fw-white/10 flex justify-around items-stretch px-1 py-2 safe-area-inset-bottom">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-lg transition-colors min-w-0 ${isActive ? 'text-fw-red' : 'text-fw-white/40 hover:text-fw-white'}`}>
              
              <Icon size={20} />
              <span className="text-[9px] font-bold uppercase tracking-wider truncate w-full text-center">
                {tab.label.split(' ')[0]}
              </span>
            </button>);

        })}
      </nav>
    </div>);

}
function AIAgentPanel() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Status Card */}
        <div className="glass p-8 rounded-xl border-fw-gold/30 bg-fw-gold/5 relative overflow-hidden lg:col-span-2">
          <div className="absolute top-0 right-0 w-64 h-64 bg-fw-gold/10 blur-3xl rounded-full pointer-events-none" />
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <div className="w-12 h-12 rounded-full bg-fw-gold/20 flex items-center justify-center text-fw-gold">
              <Bot size={24} />
            </div>
            <div>
              <h2 className="font-display text-2xl uppercase text-fw-gold">
                AI Manager Active
              </h2>
              <p className="text-sm text-fw-white/60">
                Automating campaigns & social growth
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 relative z-10">
            <div className="p-4 bg-fw-black/50 rounded-lg border border-fw-white/5">
              <span className="text-xs text-fw-white/50 uppercase tracking-wider block mb-1">
                Auto-Captions Generated
              </span>
              <span className="font-display text-2xl">142</span>
            </div>
            <div className="p-4 bg-fw-black/50 rounded-lg border border-fw-white/5">
              <span className="text-xs text-fw-white/50 uppercase tracking-wider block mb-1">
                Leads Captured
              </span>
              <span className="font-display text-2xl">8,405</span>
            </div>
          </div>
        </div>

        {/* AI Guide Tool */}
        <div className="glass p-8 rounded-xl border-fw-red/30 bg-fw-red/5">
          <h3 className="font-display text-xl uppercase mb-4 text-fw-red">
            AI Strategy Guide
          </h3>
          <p className="text-sm text-fw-white/70 mb-6">
            Ask the AI for release strategies, merch pricing, or tour routing.
          </p>
          <div className="space-y-4">
            <div className="p-3 bg-fw-black/50 rounded text-sm text-fw-white/80 border border-fw-white/10">
              "Based on current Spotify data, dropping the next single on a
              Thursday night will increase playlisting odds by 14%."
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask AI..."
                className="flex-1 bg-fw-black border border-fw-white/20 rounded px-3 py-2 text-sm focus:outline-none focus:border-fw-red" />
              
              <button className="bg-fw-red text-fw-white px-4 py-2 rounded text-sm font-bold uppercase">
                Ask
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Automation Toggles */}
      <div className="glass p-8 rounded-xl border-fw-white/10">
        <h3 className="font-display text-xl uppercase mb-6">
          Automation Settings
        </h3>
        <div className="space-y-4">
          {[
          {
            title: 'Auto-Generate Social Captions',
            desc: 'AI creates TikTok/IG captions based on track mood.'
          },
          {
            title: 'Smart Lead Nurturing',
            desc: 'Automatically email fans who abandon merch carts.'
          },
          {
            title: 'Campaign Optimization',
            desc: 'AI adjusts ad spend towards highest converting cities.'
          }].
          map((setting, i) =>
          <div
            key={i}
            className="flex items-center justify-between p-4 bg-fw-black/30 rounded-lg border border-fw-white/5">
            
              <div>
                <h4 className="font-bold uppercase tracking-wider text-sm">
                  {setting.title}
                </h4>
                <p className="text-xs text-fw-white/50 mt-1">{setting.desc}</p>
              </div>
              <div className="w-12 h-6 bg-fw-red rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-fw-white rounded-full" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

}