import React, { useState } from 'react';
import { FileText, Download, Filter, Plus, Search, MoreVertical, File, FileCode, FileImage } from 'lucide-react';

// Datos de ejemplo (MOCK)
const MOCK_DOCUMENTS = [
  { id: 1, name: 'Contrato Marco Cliente A.pdf', type: 'pdf', size: '2.4 MB', date: '10 Oct 2023', client: 'Empresas A' },
  { id: 2, name: 'Especificación Técnica v2.docx', type: 'doc', size: '1.1 MB', date: '12 Oct 2023', client: 'Empresas A' },
  { id: 3, name: 'Presupuesto Proyecto Alpha.xlsx', type: 'xls', size: '856 KB', date: '15 Oct 2023', client: 'Tech Solutions' },
  { id: 4, name: 'Logo Corporativo.png', type: 'img', size: '4.2 MB', date: '20 Oct 2023', client: 'Global Corp' },
  { id: 5, name: 'Anexo de Contrato.pdf', type: 'pdf', size: '1.8 MB', date: '22 Oct 2023', client: 'Global Corp' },
  { id: 6, name: 'Script de Migración.sql', type: 'code', size: '12 KB', date: '25 Oct 2023', client: 'Tech Solutions' },
];

export const DocumentacionPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDocs = MOCK_DOCUMENTS.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getIcon = (type: string) => {
    switch(type) {
      case 'pdf': return <FileText className="w-5 h-5 text-red-500" />;
      case 'doc': return <FileText className="w-5 h-5 text-blue-500" />;
      case 'xls': return <FileText className="w-5 h-5 text-green-500" />;
      case 'img': return <FileImage className="w-5 h-5 text-purple-500" />;
      case 'code': return <FileCode className="w-5 h-5 text-gray-500" />;
      default: return <File className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Documentación</h1>
          <p className="text-base text-neutral-600">
            Gestiona centralizadamente los archivos y contratos de tus clientes.
          </p>
        </div>
        <button className="flex items-center space-x-2 bg-accent-600 hover:bg-accent-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm">
          <Plus className="w-5 h-5" />
          <span>Nuevo Archivo</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-neutral-200 flex flex-col sm:flex-row gap-4 justify-between items-center">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Buscar por nombre o cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all"
          />
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-neutral-300 rounded-lg text-neutral-700 hover:bg-neutral-50 transition-colors">
          <Filter className="w-5 h-5" />
          <span>Filtros</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-neutral-700 text-sm">Nombre</th>
                <th className="px-6 py-4 font-semibold text-neutral-700 text-sm">Cliente</th>
                <th className="px-6 py-4 font-semibold text-neutral-700 text-sm">Fecha</th>
                <th className="px-6 py-4 font-semibold text-neutral-700 text-sm">Tamaño</th>
                <th className="px-6 py-4 font-semibold text-neutral-700 text-sm text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-neutral-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-neutral-100 rounded-lg">
                        {getIcon(doc.type)}
                      </div>
                      <span className="font-medium text-neutral-900 group-hover:text-accent-700 transition-colors">
                        {doc.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {doc.client}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-600">{doc.date}</td>
                  <td className="px-6 py-4 text-sm text-neutral-600">{doc.size}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                       <button className="p-2 text-neutral-400 hover:text-accent-600 hover:bg-accent-50 rounded-full transition-all" title="Descargar">
                        <Download className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-full transition-all">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredDocs.length === 0 && (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neutral-100 mb-4">
              <File className="w-8 h-8 text-neutral-400" />
            </div>
            <h3 className="text-lg font-medium text-neutral-900">No se encontraron documentos</h3>
            <p className="mt-1 text-neutral-500">Prueba con otros términos de búsqueda.</p>
          </div>
        )}
      </div>
    </div>
  );
};
