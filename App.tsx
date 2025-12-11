import React, { useState, ChangeEvent } from 'react';
import { Plus, Trash2, Download, Upload, Image as ImageIcon, Camera } from 'lucide-react';
import { QuotationData, QuotationItem } from './types';
import { QuotationPreview } from './components/QuotationPreview';
import { generatePDF } from './utils/pdfGenerator';

const App: React.FC = () => {
  const [data, setData] = useState<QuotationData>({
    folio: '7180',
    date: new Date().toLocaleDateString('es-MX'),
    clientName: 'Lizbeth Adriani Pool Chable',
    clientPhone: '9811690910',
    clientEmail: '',
    clientRfc: '',
    paymentMethod: 'EFECTIVO',
    items: [
      { id: '1', quantity: 45, description: 'invitaciones CAJITA LIRIO', unitPrice: 109 }
    ],
    ivaRate: 0,
    downPayment: 2000,
    deliveryDate: '29 DE DICIEMBRE 2025',
    referenceImages: [],
    companyLogo: ''
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  // Item management
  const updateItem = (id: string, field: keyof QuotationItem, value: string | number) => {
    setData(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const addItem = () => {
    const newItem: QuotationItem = {
      id: Date.now().toString(),
      quantity: 1,
      description: '',
      unitPrice: 0
    };
    setData(prev => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const removeItem = (id: string) => {
    setData(prev => ({ ...prev, items: prev.items.filter(item => item.id !== id) }));
  };

  // Image Upload Logic
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = (Array.from(e.target.files) as File[]).slice(0, 5 - data.referenceImages.length);
      
      files.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setData(prev => {
            // Check limits again inside async callback
            if (prev.referenceImages.length >= 5) return prev;
            return {
              ...prev,
              referenceImages: [...prev.referenceImages, reader.result as string]
            };
          });
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setData(prev => ({
      ...prev,
      referenceImages: prev.referenceImages.filter((_, i) => i !== index)
    }));
  };

  // Logo Upload Logic
  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setData(prev => ({ ...prev, companyLogo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row font-sans text-gray-900">
      
      {/* LEFT SIDEBAR - EDIT FORM */}
      <div className="w-full md:w-1/3 p-6 bg-white shadow-xl overflow-y-auto h-screen border-r border-gray-200 z-10">
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-pink-500 rounded text-white">
                <ImageIcon size={24} />
            </div>
            <h2 className="text-2xl font-bold text-pink-600">Editor de Cotización</h2>
        </div>

        <div className="space-y-6">
          
          {/* Logo Section */}
          <section className="space-y-3">
             <h3 className="font-semibold text-gray-700 border-b pb-1">Logotipo de la Empresa</h3>
             <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
                <div className="w-16 h-16 border rounded-full overflow-hidden bg-white flex items-center justify-center relative shadow-sm">
                   {data.companyLogo ? (
                     <img src={data.companyLogo} alt="Logo" className="w-full h-full object-cover" />
                   ) : (
                     <div className="text-center">
                        <Camera size={20} className="text-gray-300 mx-auto" />
                     </div>
                   )}
                </div>
                <div className="flex-1">
                    <label className="cursor-pointer bg-white border border-pink-300 text-pink-600 px-3 py-1.5 rounded text-sm hover:bg-pink-50 transition inline-flex items-center gap-2">
                       <Upload size={14} />
                       {data.companyLogo ? 'Cambiar Logo' : 'Subir Logo'}
                       <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                    </label>
                    <p className="text-[10px] text-gray-400 mt-1">Recomendado: Formato cuadrado o circular (PNG/JPG)</p>
                </div>
             </div>
          </section>

          {/* General Info */}
          <section className="space-y-3">
            <h3 className="font-semibold text-gray-700 border-b pb-1">Información General</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500">Folio</label>
                <input type="text" name="folio" value={data.folio} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500">Fecha</label>
                <input type="text" name="date" value={data.date} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500">Cliente</label>
              <input type="text" name="clientName" value={data.clientName} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-3">
               <div>
                <label className="block text-xs font-bold text-gray-500">Teléfono</label>
                <input type="text" name="clientPhone" value={data.clientPhone} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
               </div>
               <div>
                <label className="block text-xs font-bold text-gray-500">RFC</label>
                <input type="text" name="clientRfc" value={data.clientRfc} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
               </div>
            </div>
             <div>
                <label className="block text-xs font-bold text-gray-500">Email</label>
                <input type="email" name="clientEmail" value={data.clientEmail} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
            </div>
            <div>
                <label className="block text-xs font-bold text-gray-500">Forma de Pago</label>
                <select name="paymentMethod" value={data.paymentMethod} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none bg-white">
                    <option value="EFECTIVO">Efectivo</option>
                    <option value="TRANSFERENCIA">Transferencia</option>
                    <option value="TARJETA">Tarjeta</option>
                </select>
            </div>
          </section>

          {/* Items */}
          <section className="space-y-3">
            <h3 className="font-semibold text-gray-700 border-b pb-1 flex justify-between items-center">
                Items de Cotización
                <button onClick={addItem} className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 flex items-center gap-1">
                    <Plus size={12} /> Agregar
                </button>
            </h3>
            <div className="space-y-2">
                {data.items.map((item) => (
                    <div key={item.id} className="p-3 bg-gray-50 rounded border border-gray-200 relative group">
                        <div className="flex gap-2 mb-2">
                            <div className="w-20">
                                <label className="text-[10px] uppercase font-bold text-gray-500">Cant.</label>
                                <input 
                                    type="number" 
                                    value={item.quantity} 
                                    onChange={(e) => updateItem(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                                    className="w-full p-1 border rounded text-sm"
                                />
                            </div>
                            <div className="flex-1">
                                <label className="text-[10px] uppercase font-bold text-gray-500">Precio Unit.</label>
                                <input 
                                    type="number" 
                                    value={item.unitPrice} 
                                    onChange={(e) => updateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                                    className="w-full p-1 border rounded text-sm"
                                />
                            </div>
                        </div>
                        <div className="mb-1">
                            <label className="text-[10px] uppercase font-bold text-gray-500">Descripción</label>
                             <input 
                                type="text" 
                                value={item.description} 
                                onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                className="w-full p-1 border rounded text-sm"
                                placeholder="Descripción del producto"
                            />
                        </div>
                        {data.items.length > 1 && (
                            <button onClick={() => removeItem(item.id)} className="absolute top-2 right-2 text-red-400 hover:text-red-600">
                                <Trash2 size={16} />
                            </button>
                        )}
                    </div>
                ))}
            </div>
          </section>

          {/* Payment Terms */}
          <section className="space-y-3">
            <h3 className="font-semibold text-gray-700 border-b pb-1">Condiciones</h3>
            <div>
                <label className="block text-xs font-bold text-gray-500">Adelanto ($)</label>
                <input type="number" name="downPayment" value={data.downPayment} onChange={(e) => setData({...data, downPayment: parseFloat(e.target.value) || 0})} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
            </div>
            <div>
                <label className="block text-xs font-bold text-gray-500">Fecha de Entrega</label>
                <input type="text" name="deliveryDate" value={data.deliveryDate} onChange={handleInputChange} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
            </div>
             <div>
                <label className="block text-xs font-bold text-gray-500">Tasa I.V.A (0 = 0%, 0.16 = 16%)</label>
                <input type="number" step="0.01" name="ivaRate" value={data.ivaRate} onChange={(e) => setData({...data, ivaRate: parseFloat(e.target.value) || 0})} className="w-full p-2 border rounded focus:ring-2 focus:ring-pink-400 outline-none" />
            </div>
          </section>

          {/* Reference Images */}
          <section className="space-y-3">
             <h3 className="font-semibold text-gray-700 border-b pb-1">Imágenes de Referencia (Máx 5)</h3>
             <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-pink-300 border-dashed rounded-lg cursor-pointer bg-pink-50 hover:bg-pink-100">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="text-pink-400 mb-2" />
                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click para subir</span></p>
                    </div>
                    <input type="file" className="hidden" multiple accept="image/*" onChange={handleImageUpload} disabled={data.referenceImages.length >= 5} />
                </label>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2">
                {data.referenceImages.map((img, idx) => (
                    <div key={idx} className="relative group aspect-square">
                        <img src={img} alt="preview" className="w-full h-full object-cover rounded border" />
                        <button onClick={() => removeImage(idx)} className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-bl text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                            ✕
                        </button>
                    </div>
                ))}
            </div>
          </section>

          <button 
            onClick={() => generatePDF('quotation-preview', data.clientName)}
            className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg flex items-center justify-center gap-2 mt-6 transition-all transform hover:scale-105"
          >
            <Download size={20} />
            Descargar PDF
          </button>
        </div>
      </div>

      {/* RIGHT SIDE - PREVIEW */}
      <div className="w-full md:w-2/3 bg-gray-600 p-8 overflow-auto flex justify-center items-start">
        <div className="transform scale-[0.7] origin-top md:scale-[0.85] lg:scale-100 transition-transform duration-200">
             <QuotationPreview data={data} id="quotation-preview" />
        </div>
      </div>

    </div>
  );
};

export default App;