import React from 'react';
import { QuotationData } from '../types';

interface QuotationPreviewProps {
  data: QuotationData;
  id: string;
}

export const QuotationPreview: React.FC<QuotationPreviewProps> = ({ data, id }) => {
  // Calculations
  const subtotal = data.items.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
  const ivaAmount = subtotal * data.ivaRate;
  const total = subtotal + ivaAmount;
  const balance = total - data.downPayment;

  // Format currency
  const fmt = (num: number) => 
    new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(num);

  return (
    <div id={id} className="bg-white w-[210mm] min-h-[297mm] p-8 mx-auto shadow-lg text-sm font-sans relative">
      {/* Header Section */}
      <div className="flex justify-between items-start mb-6">
        {/* Logo Area - Simulating the pink circle from the image */}
        <div className="w-40 h-40 flex-shrink-0 relative flex items-center justify-center">
            {data.companyLogo ? (
                 <img src={data.companyLogo} alt="Logo" className="max-w-full max-h-full object-contain" />
            ) : (
                /* Default CSS Logo Simulation */
                <div className="w-full h-full rounded-full border-4 border-pink-400 border-dashed p-1 bg-white flex items-center justify-center relative overflow-hidden">
                     <div className="absolute inset-0 bg-pink-100 opacity-20 transform rotate-45"></div>
                     <div className="text-center z-10">
                        <h1 className="font-['Dancing_Script'] text-4xl text-gray-800 leading-tight">La<br/>Tarjeteria</h1>
                        <div className="bg-gray-700 text-white text-xs px-2 py-0.5 mt-1 transform -rotate-2">Campeche</div>
                     </div>
                </div>
            )}
        </div>

        {/* Company Info */}
        <div className="text-right flex flex-col items-end">
          <h1 className="font-['Dancing_Script'] text-5xl text-black mb-2">La Tarjeteria</h1>
          <h2 className="font-['Dancing_Script'] text-4xl text-black mb-4">Campeche</h2>
          
          <div className="text-gray-800 text-xs font-semibold">
            <p>(INVITACIONES - TELEFONO 999297 4181-</p>
            <p>WHATSAPP 981 1868010)</p>
          </div>

          <div className="mt-4 border border-black px-2 py-1 flex items-center gap-2">
            <span className="font-bold">Folio</span>
            <span className="text-lg font-mono">{data.folio}</span>
          </div>
        </div>
      </div>

      <p className="mb-4 text-xs text-gray-700">
        Atendiendo a su amable solicitud enviamos la nota de venta correspondiente quedando a sus órdenes.
      </p>

      {/* Client Info Grid - Matching the Green Table style */}
      <div className="grid grid-cols-4 border-2 border-black mb-6">
        {/* Row 1 */}
        <div className="col-span-2 border-r border-b border-black">
          <div className="bg-green-500 text-white font-bold text-center py-1 border-b border-black">Cliente</div>
          <div className="p-2 uppercase h-10 flex items-center text-sm">{data.clientName}</div>
        </div>
        <div className="col-span-1 border-r border-b border-black">
          <div className="bg-green-500 text-white font-bold text-center py-1 border-b border-black">Contacto</div>
          <div className="p-2 h-10 flex items-center text-xs truncate">{data.clientPhone}</div>
        </div>
        <div className="col-span-1 border-b border-black">
            <div className="grid grid-cols-2 h-full">
                 <div className="border-r border-black">
                    <div className="bg-green-500 text-white font-bold text-center py-1 border-b border-black">RFC</div>
                    <div className="p-1 h-10 flex items-center justify-center text-xs">{data.clientRfc}</div>
                 </div>
                 <div>
                    <div className="bg-green-500 text-white font-bold text-center py-1 border-b border-black">Fecha</div>
                    <div className="p-1 h-10 flex items-center justify-center text-xs">{data.date}</div>
                 </div>
            </div>
        </div>

        {/* Row 2 */}
        <div className="col-span-2 border-r border-black flex flex-col justify-between">
           {/* Empty spacer or address could go here */}
           <div className="bg-green-500 h-6 w-full border-b border-black"></div>
           <div className="flex-grow p-2 text-xs text-gray-500 italic"></div>
        </div>
        <div className="col-span-1 border-r border-black">
           <div className="bg-green-500 text-white font-bold text-center py-1 border-b border-black">Correo electrónico</div>
           <div className="p-2 h-12 flex items-center justify-center text-xs break-all">{data.clientEmail}</div>
        </div>
        <div className="col-span-1">
             <div className="grid grid-cols-2 h-full">
                 <div className="border-r border-black">
                    <div className="bg-green-500 text-white font-bold text-center py-1 border-b border-black">Teléfono</div>
                    <div className="p-1 h-12 flex items-center justify-center text-xs">{data.clientPhone}</div>
                 </div>
                 <div className="flex flex-col">
                    <div className="bg-green-500 text-white font-bold text-center py-1 border-b border-black text-[10px] leading-tight">Forma de PAGO</div>
                    <div className="p-1 flex-grow flex items-center justify-center text-xs font-bold uppercase">{data.paymentMethod}</div>
                 </div>
            </div>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full border-2 border-black mb-2 border-collapse">
        <thead>
          <tr className="bg-green-500 text-white">
            <th className="border-r border-black py-1 w-16">Cantidad</th>
            <th className="border-r border-black py-1">Descripción</th>
            <th className="border-r border-black py-1 w-24">Precio Unitario</th>
            <th className="py-1 w-24">Precio Total</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((item) => (
            <tr key={item.id} className="border-b border-black">
              <td className="border-r border-black p-2 text-center font-bold">{item.quantity}</td>
              <td className="border-r border-black p-2 uppercase text-sm">{item.description}</td>
              <td className="border-r border-black p-2 text-center">{fmt(item.unitPrice)}</td>
              <td className="p-2 text-center font-bold">{fmt(item.quantity * item.unitPrice)}</td>
            </tr>
          ))}
          {/* Fill empty rows to make it look like the sheet */}
          {Array.from({ length: Math.max(0, 8 - data.items.length) }).map((_, i) => (
             <tr key={`empty-${i}`} className="border-b border-black h-8">
               <td className="border-r border-black"></td>
               <td className="border-r border-black"></td>
               <td className="border-r border-black"></td>
               <td className=""></td>
             </tr>
          ))}
        </tbody>
      </table>

      {/* Totals Section */}
      <div className="flex justify-end mb-8">
        <div className="w-64 border-2 border-t-0 border-black">
          <div className="flex justify-between border-b border-gray-400 px-2 py-1">
            <span className="font-bold">Subtotal</span>
            <span>{fmt(subtotal)}</span>
          </div>
          <div className="flex justify-between border-b border-gray-400 px-2 py-1">
            <span className="font-bold">I.V.A.</span>
            <span>{fmt(ivaAmount)}</span>
          </div>
          <div className="flex justify-between px-2 py-2 bg-gray-50">
            <span className="font-bold text-lg">Total</span>
            <span className="font-bold text-lg">{fmt(total)}</span>
          </div>
        </div>
      </div>

      {/* Payment Terms - Large Center Text */}
      <div className="text-center mb-10 space-y-2">
        <h3 className="text-xl font-bold uppercase">FORMA DE PAGO:</h3>
        <p className="text-lg font-bold">ADELANTO DE {fmt(data.downPayment)}</p>
        <p className="text-lg font-bold">SALDO DE {fmt(balance)}</p>
        
        <div className="pt-4">
            <p className="text-lg font-bold">Las invitaciones se entregarán</p>
            <p className="text-xl font-bold uppercase">{data.deliveryDate || '_______'}</p>
        </div>
      </div>

      {/* Reference Images */}
      {data.referenceImages.length > 0 && (
        <div className="mt-8 page-break-inside-avoid">
          <h4 className="text-center font-bold mb-4 uppercase text-gray-500 text-xs tracking-widest">Referencias de Diseño</h4>
          <div className="flex flex-wrap justify-center gap-4">
            {data.referenceImages.map((img, idx) => (
              <div key={idx} className="w-40 h-40 border border-gray-200 p-2 shadow-sm rounded bg-white">
                <img src={img} alt={`Ref ${idx}`} className="w-full h-full object-cover rounded" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};