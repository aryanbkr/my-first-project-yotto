'use client';
import { useState, useRef, DragEvent, ReactNode, ReactElement } from 'react';
import { cn } from '@/components/ui/GlassCard';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutTemplate, Heading, Type, Image, List, MousePointerClick,
  ShoppingBag, Star, Send, Eye, Trash2, Copy, GripVertical,
  ChevronRight, ChevronLeft, Monitor, Tablet, Smartphone, Plus,
  Save, X, Type as TypeIcon, Rows as RowsIcon, AlignLeft, Palette,
  Box, Mail, MapPin, Phone, Menu
} from 'lucide-react';

// ---------- Component Definitions ----------
type BuilderComponentType = 'heading' | 'text' | 'image' | 'button' | 'card' | 'navbar' | 'hero' | 'features' | 'cta' | 'footer' | 'list' | 'form';

interface BuilderComponent {
  id: string;
  type: BuilderComponentType;
  props: Record<string, string>;
}

interface ComponentDef {
  type: BuilderComponentType;
  label: string;
  icon: ReactNode;
  defaultProps: Record<string, string>;
defaultContent?: (props: any) => ReactElement;
  paletted?: boolean;
}

const PALETTE: ComponentDef[] = [
{ type: 'heading', label: 'Heading', icon: <Heading className="h-5 w-5" />, defaultProps: { text: 'Your Heading Here', size: 'text-4xl', color: 'text-white', align: 'text-left' } },
  { type: 'text', label: 'Paragraph', icon: <AlignLeft className="h-5 w-5" />, defaultProps: { text: 'Add a paragraph of text here. Click to edit.', size: 'text-base', color: 'text-gray-300', align: 'text-left' } },
  { type: 'image', label: 'Image', icon: <Image className="h-5 w-5" />, defaultProps: { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085', alt: 'image', h: 'h-64' } },
  { type: 'button', label: 'Button', icon: <MousePointerClick className="h-5 w-5" />, defaultProps: { text: 'Click Me', style: 'bg-indigo-600', align: 'text-left' } },
  { type: 'navbar', label: 'Navbar', icon: <Menu className="h-5 w-5" />, defaultContent: NavbarPreview, defaultProps: { brand: 'Brand', bg: 'bg-white/5' } },
  { type: 'hero', label: 'Hero Section', icon: <LayoutTemplate className="h-5 w-5" />, defaultContent: HeroPreview, defaultProps: { title: 'Build Something Amazing', subtitle: 'High-performance websites in minutes.', bg: 'from-indigo-900/40 to-purple-900/20' } },
  { type: 'features', label: 'Features', icon: <TypeIcon className="h-5 w-5" />, defaultContent: FeaturesPreview, defaultProps: { title: 'Features' } },
  { type: 'cta', label: 'CTA Banner', icon: <Star className="h-5 w-5" />, defaultContent: CtaPreview, defaultProps: { title: 'Ready to get started?', }
  },
  { type: 'footer', label: 'Footer', icon: <Menu className="h-5 w-5" />, defaultContent: FooterPreview, defaultProps: { brand: 'Brand' } },
];

// Preview sub-components
function NavbarPreview(p: any) {
  return (
    <div className="w-full rounded-lg border border-white/10 bg-white/5 backdrop-blur px-4 py-3 flex items-center justify-between">
      <span className="font-bold text-white">{p.brand || 'Brand'}</span>
      <div className="flex items-center gap-4 text-xs text-gray-300">
        <span>Home</span><span>About</span><span>Contact</span>
        <span className="px-3 py-1 rounded bg-indigo-600 text-white">Sign Up</span>
      </div>
    </div>
  );
}
function HeroPreview(p: any) {
  return (
    <div className={cn("w-full rounded-xl bg-gradient-to-br p-8 text-center", p.bg || 'from-indigo-900/40 to-purple-900/20')}>
      <h2 className="text-2xl font-bold text-white">{p.title}</h2>
      <p className="text-sm text-gray-400 mt-2">{p.subtitle}</p>
      <button className="mt-4 px-5 py-2 rounded-full bg-indigo-600 text-white text-sm">Get Started</button>
    </div>
  );
}
function FeaturesPreview(p: any) {
  return (
    <div className="w-full rounded-xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-lg font-bold text-white text-center mb-4">{p.title}</h3>
      <div className="grid grid-cols-3 gap-3">
        {['Fast', 'Secure', 'Scalable'].map((f) => (
          <div key={f} className="p-3 rounded-lg bg-white/5 border border-white/10 text-center">
            <Star className="h-4 w-4 mx-auto text-indigo-400 mb-1" />
            <p className="text-xs text-gray-300">{f}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
function CtaPreview(p: any) {
  return (
    <div className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center">
      <h3 className="text-lg font-bold text-white">{p.title}</h3>
      <button className="mt-3 px-5 py-2 rounded-full bg-white text-indigo-700 text-sm font-medium">Contact Us</button>
    </div>
  );
}
function FooterPreview(p: any) {
  return (
    <div className="w-full rounded-lg border-t border-white/10 bg-black/30 p-4 text-center">
      <p className="text-xs text-gray-400">© 2025 {p.brand || 'Brand'}. All rights reserved.</p>
    </div>
  );
}

// Render a component on canvas
function renderComponent(c: BuilderComponent) {
  const p = c.props;
  switch (c.type) {
    case 'heading':
      return <div className={cn("min-h-[1.5rem] outline-dashed outline-1 outline-indigo-400/30 rounded px-2 py-1", p.align)}><h2 className={cn("font-bold", p.size, p.color)}>{p.text}</h2></div>;
    case 'text':
      return <div className={cn("min-h-[1rem] outline-dashed outline-1 outline-indigo-400/30 rounded px-2 py-1", p.align)}><p className={cn(p.size, p.color)}>{p.text}</p></div>;
    case 'image':
      return <div className="rounded-lg overflow-hidden outline-dashed outline-1 outline-indigo-400/30"><img src={p.src} alt={p.alt} className={cn("w-full object-cover", p.h)} /></div>;
    case 'button':
      return <div className={cn("outline-dashed outline-1 outline-indigo-400/30 rounded px-2 py-1", p.align)}><button className={cn("px-5 py-2 rounded-full text-white text-sm font-medium", p.style)}>{p.text}</button></div>;
    case 'navbar': return <NavbarPreview {...p} />;
    case 'hero': return <HeroPreview {...p} />;
    case 'features': return <FeaturesPreview {...p} />;
    case 'cta': return <CtaPreview {...p} />;
    case 'footer': return <FooterPreview {...p} />;
    default: return null;
  }
}

// Layout for builder
const LAYOUTS = {
  desktop: { label: 'Desktop', icon: <Monitor className="h-4 w-4" />, width: '100%' },
  tablet: { label: 'Tablet', icon: <Tablet className="h-4 w-4" />, width: '768px' },
  mobile: { label: 'Mobile', icon: <Smartphone className="h-4 w-4" />, width: '390px' },
};

export default function BuilderPage() {
  const [components, setComponents] = useState<BuilderComponent[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [draggedType, setDraggedType] = useState<BuilderComponentType | null>(null);
  const [layout, setLayout] = useState<keyof typeof LAYOUTS>('desktop');
  const [preview, setPreview] = useState(false);
  const [showPalette, setShowPalette] = useState(true);
  const [showProps, setShowProps] = useState(true);
  const [siteName, setSiteName] = useState('My Website');
  const [saved, setSaved] = useState(false);
  const dragCount = useRef(0);

  const selected = components.find(c => c.id === selectedId) || null;

  const addComponent = (type: BuilderComponentType, index?: number) => {
    const def = PALETTE.find(d => d.type === type)!;
    const comp: BuilderComponent = {
      id: `${type}-${Date.now()}`,
      type,
      props: { ...def.defaultProps },
    };
    setComponents(prev => {
      const next = [...prev];
      if (index !== undefined) next.splice(index, 0, comp);
      else next.push(comp);
      return next;
    });
    setSelectedId(comp.id);
  };

  const onDragStart = (e: DragEvent, type: BuilderComponentType) => {
    e.dataTransfer.setData('text/plain', type);
    setDraggedType(type);
    dragCount.current = 0;
  };

  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const onDrop = (e: DragEvent, indexToInsert?: number) => {
    e.preventDefault();
    dragCount.current = 0;
    setDraggedType(null);
    setDragOver(null);
    const type = (e.dataTransfer.getData('text/plain') || draggedType) as BuilderComponentType;
    if (PALETTE.some(d => d.type === type)) {
      addComponent(type, indexToInsert);
    }
  };

  const onDropOnCanvas = (e: DragEvent) => {
    onDrop(e, components.length);
  };

  const moveComponent = (fromId: string, toIndex: number) => {
    setComponents(prev => {
      const fromIdx = prev.findIndex(c => c.id === fromId);
      if (fromIdx === -1) return prev;
      const next = [...prev];
      const [moved] = next.splice(fromIdx, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const removeComponent = (id: string) => {
    setComponents(prev => prev.filter(c => c.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const duplicateComponent = (id: string) => {
    setComponents(prev => {
      const idx = prev.findIndex(c => c.id === id);
      if (idx === -1) return prev;
      const copy = { ...prev[idx], id: `${prev[idx].type}-copy-${Date.now()}` };
      const next = [...prev];
      next.splice(idx + 1, 0, copy);
      return next;
    });
  };

  const updateProp = (key: string, value: string) => {
    if (!selectedId) return;
    setComponents(prev => prev.map(c => c.id === selectedId ? { ...c, props: { ...c.props, [key]: value } } : c));
  };

  const saveSite = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const propFields = selected ? Object.keys(selected.props).filter(k =>
    ['text', 'title', 'subtitle', 'brand', 'src', 'alt'].includes(k)
  ) : [];

  return (
    <div className="h-full flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 mb-4 flex-wrap">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">Website Builder</h1>
          <input
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="bg-transparent border border-white/10 rounded-lg px-2 py-1 text-sm text-gray-300 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2">
          {/* Device toggle */}
          <div className="flex items-center glass rounded-lg p-1">
            {(Object.keys(LAYOUTS) as (keyof typeof LAYOUTS)[]).map(k => (
              <button
                key={k}
                onClick={() => setLayout(k)}
                className={cn("p-2 rounded-md transition-all", layout === k ? "bg-indigo-600 text-white" : "text-gray-400 hover:text-white")}
                title={LAYOUTS[k].label}
              >
                {LAYOUTS[k].icon}
              </button>
            ))}
          </div>
          <button
            onClick={() => setPreview(!preview)}
            className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border", preview ? "bg-indigo-600 border-indigo-600 text-white" : "glass text-gray-300 hover:text-white")}
          >
            <Eye className="h-4 w-4" /> {preview ? 'Exit Preview' : 'Preview'}
          </button>
          <button onClick={saveSite} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm font-medium text-white transition-all">
            <Save className="h-4 w-4" /> {saved ? 'Saved!' : 'Save'}
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-4 min-h-0">
        {/* Left Palette */}
        <div className={cn("transition-all duration-300", showPalette ? "w-56" : "w-0 opacity-0 overflow-hidden")}>
          <div className="glass rounded-xl p-3 h-full flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-300">Components</h3>
              <button onClick={() => setShowPalette(false)} className="text-gray-500 hover:text-white"><ChevronLeft className="h-4 w-4" /></button>
            </div>
            <div className="space-y-2 overflow-y-auto flex-1">
              {PALETTE.map(def => (
                <div
                  key={def.type}
                  draggable
                  onDragStart={(e) => onDragStart(e, def.type)}
                  onDragEnd={() => { dragCount.current = 0; setDraggedType(null); }}
                  className="flex items-center gap-2 p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 cursor-grab active:cursor-grabbing transition-all text-sm text-gray-300"
                >
                  <span className="text-indigo-400">{def.icon}</span>
                  {def.label}
                </div>
              ))}
            </div>
          </div>
        </div>
        {!showPalette && (
          <button onClick={() => setShowPalette(true)} className="self-center p-2 rounded-lg glass text-gray-400 hover:text-white">
            <ChevronRight className="h-4 w-4" />
          </button>
        )}

        {/* Canvas */}
        <div className="flex-1 bg-black/30 rounded-xl border border-white/10 overflow-auto relative">
          <div
            className="min-h-full flex justify-center p-6"
            onDragOver={onDragOver}
            onDrop={onDropOnCanvas}
          >
            <div
              className="transition-all duration-300"
              style={{ width: layout === 'desktop' ? '100%' : LAYOUTS[layout].width, maxWidth: '100%' }}
            >
              {/* Empty state */}
              {components.length === 0 && !preview && (
                <div className="h-[400px] flex flex-col items-center justify-center text-center border-2 border-dashed border-white/10 rounded-2xl">
                  <LayoutTemplate className="h-12 w-12 text-indigo-400/50 mb-4" />
                  <p className="text-gray-400 font-medium">Drag & drop components here</p>
                  <p className="text-sm text-gray-600 mt-1">or click to add from the palette</p>
                  <div className="flex gap-2 mt-4 flex-wrap justify-center">
                    {PALETTE.slice(0, 6).map(def => (
                      <button
                        key={def.type}
                        onClick={() => addComponent(def.type)}
                        className="px-3 py-1.5 text-xs rounded-lg glass text-gray-300 hover:bg-white/10 transition-all"
                      >
                        + {def.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Live Preview */}
              {preview && (
                <div className="bg-[#050505] rounded-xl min-h-[400px] p-0 overflow-hidden">
                  <div className="bg-white/5 border-b border-white/10 px-4 py-2 flex items-center justify-between">
                    <span className="font-bold text-white">{siteName}</span>
                    <div className="flex gap-3 text-xs text-gray-400"><span>Home</span><span>About</span><span>Contact</span></div>
                  </div>
                  {components.length === 0 ? (
                    <div className="h-[300px] flex items-center justify-center text-gray-500">Empty site</div>
                  ) : (
                    <div className="space-y-4 p-4">
                      {components.map(c => (
                        <div key={c.id}>{renderComponent(c)}</div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Editor Canvas */}
              {!preview && components.map((c, i) => (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setSelectedId(c.id)}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(c.id); }}
                  onDrop={(e) => { e.stopPropagation(); onDrop(e, i); }}
                  className={cn(
                    "group relative mb-3 rounded-lg transition-all cursor-pointer",
                    selectedId === c.id ? "ring-2 ring-indigo-500 bg-indigo-500/5" : "hover:ring-1 hover:ring-white/20",
                    dragOver === c.id && "ring-2 ring-indigo-400 bg-indigo-500/10"
                  )}
                >
                  {/* Drag handle */}
                  <div
                    className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 cursor-grab p-1 text-gray-400 hover:text-white"
                    draggable
                    onDragStart={(e) => { e.dataTransfer.setData('text/plain', c.type); e.stopPropagation(); setDraggedType(c.type); }}
                    onDrop={(e) => { e.preventDefault(); e.stopPropagation(); moveComponent(c.id, i); }}
                  >
                    <GripVertical className="h-4 w-4" />
                  </div>
                  {/* Toolbar */}
                  <div className="absolute -top-3 right-2 opacity-0 group-hover:opacity-100 flex gap-1 z-20">
                    <button onClick={() => duplicateComponent(c.id)} className="p-1.5 rounded bg-indigo-600 text-white hover:bg-indigo-700" title="Duplicate"><Copy className="h-3.5 w-3.5" /></button>
                    <button onClick={() => removeComponent(c.id)} className="p-1.5 rounded bg-red-600 text-white hover:bg-red-700" title="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                  <div className="p-2">{renderComponent(c)}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Properties Panel */}
        <div className={cn("transition-all duration-300", showProps ? "w-64" : "w-0 opacity-0 overflow-hidden")}>
          <div className="glass rounded-xl p-3 h-full flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-300">Properties</h3>
              <button onClick={() => setShowProps(false)} className="text-gray-500 hover:text-white"><ChevronRight className="h-4 w-4" /></button>
            </div>
            {!showProps ? (
              <button onClick={() => setShowProps(true)} className="self-center p-2 rounded-lg glass text-gray-400"><ChevronLeft className="h-4 w-4" /></button>
            ) : !selected ? (
              <div className="text-sm text-gray-500 text-center mt-8">
                <Box className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                Select a component to edit its properties
              </div>
            ) : (
              <div className="space-y-4 overflow-y-auto flex-1">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Component</label>
                  <div className="text-sm font-medium text-white capitalize px-2 py-1.5 rounded bg-white/5 border border-white/10">
                    {selected.type}
                  </div>
                </div>

                {/* Text props */}
                {('text' in selected.props || 'title' in selected.props || 'subtitle' in selected.props || 'brand' in selected.props) && (
                  <div className="space-y-3">
                    {propFields.map(key => (
                      <div key={key}>
                        <label className="text-xs text-gray-400 block mb-1 capitalize">{key}</label>
                        <input
                          value={selected.props[key]}
                          onChange={(e) => updateProp(key, e.target.value)}
                          className="w-full bg-black/20 border border-white/10 rounded px-2 py-1.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* Image src */}
                {selected.props.src !== undefined && (
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Image URL</label>
                    <input
                      value={selected.props.src}
                      onChange={(e) => updateProp('src', e.target.value)}
                      className="w-full bg-black/20 border border-white/10 rounded px-2 py-1.5 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                )}

                {selected.type === 'heading' && (
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Size</label>
                    <select value={selected.props.size} onChange={(e) => updateProp('size', e.target.value)} className="w-full bg-black/20 border border-white/10 rounded px-2 py-1.5 text-sm text-white focus:outline-none">
                      <option value="text-2xl">Small</option>
                      <option value="text-4xl">Medium</option>
                      <option value="text-6xl">Large</option>
                    </select>
                  </div>
                )}

                {selected.type === 'button' && (
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Color</label>
                    <select value={selected.props.style} onChange={(e) => updateProp('style', e.target.value)} className="w-full bg-black/20 border border-white/10 rounded px-2 py-1.5 text-sm text-white focus:outline-none">
                      <option value="bg-indigo-600">Indigo</option>
                      <option value="bg-purple-600">Purple</option>
                      <option value="bg-emerald-600">Green</option>
                      <option value="bg-red-600">Red</option>
                      <option value="bg-white text-black">White</option>
                    </select>
                  </div>
                )}

                {(selected.type === 'heading' || selected.type === 'text' || selected.type === 'button') && (
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Alignment</label>
                    <div className="flex gap-1">
                      {['text-left', 'text-center', 'text-right'].map(a => (
                        <button
                          key={a}
                          onClick={() => updateProp('align', a)}
                          className={cn("flex-1 px-2 py-1.5 text-xs rounded border text-gray-300", selected.props.align === a ? "bg-indigo-600 border-indigo-600 text-white" : "border-white/10 bg-white/5")}
                        >
                          {a === 'text-left' ? 'Left' : a === 'text-center' ? 'Center' : 'Right'}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button onClick={() => removeComponent(selected.id)} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-600/20 border border-red-600/40 text-red-400 text-sm hover:bg-red-600/30 transition-all">
                  <Trash2 className="h-4 w-4" /> Delete Component
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
