
import React, { useState, useEffect, useRef } from 'react';
import { 
  Plus, 
  Trash2, 
  Save, 
  Printer, 
  LayoutDashboard,
  FileDown,
  ChevronDown
} from 'lucide-react';
import { 
  AlatKelengkapanId, 
  FormState, 
  ActivityData 
} from './types';
import { ALAT_KELENGKAPAN_LIST, TEMPLATE_CLASSIFICATIONS } from './constants';

const LOCAL_STORAGE_KEY = 'mrp_work_program_data_v2';

const createEmptyActivity = (): ActivityData => ({
  namaKegiatan: '',
  hasilDicapai: '',
  jumlahPeserta: '',
  waktuPelaksanaan: '',
  anggaran: '',
  keterangan: ''
});

const App: React.FC = () => {
  const [activeAlat, setActiveAlat] = useState<AlatKelengkapanId>('lembaga');
  const [formState, setFormState] = useState<FormState>({});
  const [isSaving, setIsSaving] = useState(false);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setFormState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved data", e);
      }
    }
  }, []);

  const handleInputChange = (classId: string, index: number, field: keyof ActivityData, value: string) => {
    setFormState(prev => {
      const currentAlatData = prev[activeAlat] || {};
      const currentClassActivities = [...(currentAlatData[classId] || [createEmptyActivity()])];
      
      currentClassActivities[index] = {
        ...currentClassActivities[index],
        [field]: value
      };

      return {
        ...prev,
        [activeAlat]: {
          ...currentAlatData,
          [classId]: currentClassActivities
        }
      };
    });
  };

  const addActivityRow = (classId: string) => {
    setFormState(prev => {
      const currentAlatData = prev[activeAlat] || {};
      const currentClassActivities = [...(currentAlatData[classId] || [createEmptyActivity()])];
      
      return {
        ...prev,
        [activeAlat]: {
          ...currentAlatData,
          [classId]: [...currentClassActivities, createEmptyActivity()]
        }
      };
    });
  };

  const removeActivityRow = (classId: string, index: number) => {
    setFormState(prev => {
      const currentAlatData = prev[activeAlat] || {};
      const currentClassActivities = [...(currentAlatData[classId] || [])];
      
      if (currentClassActivities.length <= 1) return prev;
      
      currentClassActivities.splice(index, 1);

      return {
        ...prev,
        [activeAlat]: {
          ...currentAlatData,
          [classId]: currentClassActivities
        }
      };
    });
  };

  const saveToLocalStorage = () => {
    setIsSaving(true);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(formState));
    setTimeout(() => setIsSaving(false), 800);
  };

  const handlePrint = () => {
    window.print();
  };

  const exportToWord = () => {
    if (!tableRef.current) return;
    
    const currentAlatInfo = ALAT_KELENGKAPAN_LIST.find(a => a.id === activeAlat);
    const tableHtml = tableRef.current.innerHTML;
    
    const styles = `
      <style>
        @page Section1 {
          size: 33.02cm 21.59cm; /* Folio / F4 size in landscape */
          margin: 1.0cm 1.0cm 1.0cm 1.0cm;
          mso-header-margin: 0.5cm;
          mso-footer-margin: 0.5cm;
          mso-page-orientation: landscape;
        }
        div.Section1 { page: Section1; }
        table { border-collapse: collapse; width: 100%; font-family: 'Arial', sans-serif; font-size: 8.5pt; table-layout: fixed; }
        th, td { border: 1px solid black; padding: 4px; vertical-align: top; word-wrap: break-word; }
        .bg-yellow-500\\/10 { background-color: #fef9c3; }
        .font-bold { font-weight: bold; }
        .text-center { text-align: center; }
        .uppercase { text-transform: uppercase; }
        .no-print { display: none; }
        textarea, input { border: none; width: 100%; font-family: inherit; font-size: inherit; background: transparent; }
        .w-12 { width: 30pt; }
        .w-80 { width: 180pt; }
        .w-32 { width: 70pt; }
        .w-36 { width: 80pt; }
        .w-40 { width: 90pt; }
      </style>
    `;

    const fullHtml = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset='utf-8'>
        <title>Program Kerja MRP 2026</title>
        ${styles}
      </head>
      <body>
        <div class="Section1">
          <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="margin:0; font-size: 14pt;">FORMAT PROGRAM KERJA DAN JADWAL KEGIATAN</h2>
            <h2 style="margin:0; font-size: 14pt;">LEMBAGA, KELOMPOK KERJA DAN ALAT KELENGKAPAN</h2>
            <h2 style="margin:0; font-size: 14pt; text-transform:uppercase">MAJELIS RAKYAT PAPUA TAHUN 2026</h2>
            <h3 style="text-align: left; margin-top: 20px; font-size: 12pt;">${currentAlatInfo?.prefix} ${currentAlatInfo?.label}</h3>
          </div>
          ${tableHtml}
        </div>
      </body>
      </html>
    `;

    const parser = new DOMParser();
    const doc = parser.parseFromString(fullHtml, 'text/html');
    doc.querySelectorAll('.no-print').forEach(el => el.remove());
    
    doc.querySelectorAll('textarea').forEach(ta => {
      const span = doc.createElement('span');
      span.textContent = ta.value;
      span.style.whiteSpace = 'pre-wrap';
      ta.parentNode?.replaceChild(span, ta);
    });
    doc.querySelectorAll('input').forEach(inp => {
      const span = doc.createElement('span');
      span.textContent = inp.value;
      inp.parentNode?.replaceChild(span, inp);
    });

    const blob = new Blob(['\ufeff', doc.documentElement.outerHTML], {
      type: 'application/msword'
    });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Program_Kerja_MRP_2026_${currentAlatInfo?.label.replace(/\s+/g, '_')}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const currentAlatInfo = ALAT_KELENGKAPAN_LIST.find(a => a.id === activeAlat);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 px-4 py-3 md:px-8 flex flex-wrap items-center justify-between no-print gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-500 p-2 rounded-lg">
            <LayoutDashboard size={20} className="text-slate-900" />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-white text-base leading-tight">MRP PROGRAM KERJA 2026</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">Majelis Rakyat Papua</p>
          </div>
        </div>

        <div className="flex items-center flex-1 max-w-md">
          <div className="relative w-full group">
            <select
              value={activeAlat}
              onChange={(e) => setActiveAlat(e.target.value as AlatKelengkapanId)}
              className="w-full appearance-none bg-slate-800 border border-slate-700 text-white py-2.5 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500 transition-all text-sm font-semibold cursor-pointer group-hover:bg-slate-750"
            >
              {ALAT_KELENGKAPAN_LIST.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.prefix} {item.label}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <ChevronDown size={18} />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={exportToWord} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-750 transition-all font-medium text-xs border border-slate-700">
            <FileDown size={16} />
            <span className="hidden lg:inline">Export Word</span>
          </button>
          <button onClick={handlePrint} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-750 transition-all font-medium text-xs border border-slate-700">
            <Printer size={16} />
            <span className="hidden lg:inline">Cetak / PDF</span>
          </button>
          <button 
            onClick={saveToLocalStorage} 
            className={`flex items-center gap-2 px-5 py-2 rounded-lg transition-all font-bold text-xs shadow-lg ${
              isSaving 
                ? 'bg-green-500 text-white shadow-green-500/20' 
                : 'bg-yellow-500 text-slate-900 hover:bg-yellow-400 shadow-yellow-500/20'
            }`}
          >
            {isSaving ? (
              <>
                <div className="h-3 w-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>DATA DISIMPAN</span>
              </>
            ) : (
              <>
                <Save size={16} />
                <span>SIMPAN DRAFT</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 overflow-x-auto">
        <div className="max-w-[1400px] mx-auto">
          {/* Print Only Header */}
          <div className="hidden print:block text-center mb-8">
            <h1 className="text-xl font-bold uppercase">FORMAT</h1>
            <h1 className="text-xl font-bold uppercase">PROGRAM KERJA DAN JADWAL KEGIATAN</h1>
            <h1 className="text-xl font-bold uppercase leading-tight">LEMBAGA, KELOMPOK KERJA DAN ALAT KELENGKAPAN</h1>
            <h1 className="text-xl font-bold uppercase">MAJELIS RAKYAT PAPUA TAHUN 2026</h1>
            <div className="mt-6 text-lg font-bold uppercase text-left border-b-2 border-black pb-2 inline-block">
              {currentAlatInfo?.prefix} {currentAlatInfo?.label}
            </div>
          </div>

          <div ref={tableRef} className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-x-auto mb-8">
            <table className="w-full border-collapse min-w-[1200px]">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                  <th className="border-b border-r border-slate-200 p-4 w-12 text-center">NO</th>
                  <th className="border-b border-r border-slate-200 p-4 w-80 text-left">KLASIFIKASI, NOMENKLATUR DAN KODE REKENING</th>
                  <th className="border-b border-r border-slate-200 p-4 text-left">NAMA KEGIATAN</th>
                  <th className="border-b border-r border-slate-200 p-4 text-left">HASIL YANG INGIN DICAPAI</th>
                  <th className="border-b border-r border-slate-200 p-4 w-32 text-left">VOLUME</th>
                  <th className="border-b border-r border-slate-200 p-4 w-32 text-left">WAKTU</th>
                  <th className="border-b border-r border-slate-200 p-4 w-36 text-left">ANGGARAN</th>
                  <th className="border-b border-slate-200 p-4 w-40 text-left">KETERANGAN</th>
                </tr>
              </thead>
              <tbody>
                {TEMPLATE_CLASSIFICATIONS.map((row) => {
                  if (row.isHeader) {
                    return (
                      <tr key={row.id} className="bg-yellow-500/5">
                        <td className="p-4 border-b border-r border-slate-200 font-bold text-slate-900 bg-yellow-500/10 text-center">{row.no}</td>
                        <td className="p-4 border-b border-r border-slate-200 font-extrabold text-slate-900 uppercase bg-yellow-500/10" colSpan={7}>
                          {row.name}
                        </td>
                      </tr>
                    );
                  }

                  const activities = formState[activeAlat]?.[row.id] || [createEmptyActivity()];

                  return activities.map((activity, index) => (
                    <tr key={`${row.id}-${index}`} className="group hover:bg-slate-50/80 transition-colors">
                      {index === 0 && (
                        <>
                          <td 
                            rowSpan={activities.length} 
                            className="p-4 border-b border-r border-slate-200 text-center font-bold text-slate-400 align-top"
                          >
                            {row.no}
                          </td>
                          <td 
                            rowSpan={activities.length} 
                            className="p-4 border-b border-r border-slate-200 align-top relative bg-slate-50/30"
                          >
                            <div className="font-bold text-slate-800 leading-tight mb-1 text-sm">{row.name}</div>
                            <div className="text-[10px] text-slate-400 font-mono mb-6">{row.code}</div>
                            
                            <button
                              onClick={() => addActivityRow(row.id)}
                              className="no-print absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1.5 bg-white text-yellow-600 border border-yellow-200 rounded-lg text-[10px] font-bold hover:bg-yellow-50 hover:border-yellow-300 transition-all shadow-sm opacity-0 group-hover:opacity-100"
                            >
                              <Plus size={12} strokeWidth={3} />
                              TAMBAH KEGIATAN
                            </button>
                          </td>
                        </>
                      )}
                      
                      <td className="p-3 border-b border-r border-slate-200 align-top relative">
                        <div className="flex gap-2">
                          {activities.length > 1 && (
                            <span className="text-[10px] font-bold text-slate-400 mt-1">{index + 1}.</span>
                          )}
                          <textarea
                            value={activity.namaKegiatan}
                            onChange={(e) => handleInputChange(row.id, index, 'namaKegiatan', e.target.value)}
                            placeholder="Isi Nama Kegiatan..."
                            className="w-full min-h-[70px] bg-transparent resize-none focus:outline-none text-sm placeholder:text-slate-200 no-print leading-relaxed"
                          />
                        </div>
                        <div className="hidden print:block text-[10px] whitespace-pre-wrap leading-relaxed">
                          {activities.length > 1 ? `${index + 1}. ` : ''}{activity.namaKegiatan}
                        </div>
                        
                        {activities.length > 1 && (
                          <button
                            onClick={() => removeActivityRow(row.id, index)}
                            className="no-print absolute top-2 right-2 p-1.5 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-md transition-all opacity-0 group-hover:opacity-100"
                            title="Hapus Baris"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </td>

                      <td className="p-3 border-b border-r border-slate-200 align-top">
                        <textarea
                          value={activity.hasilDicapai}
                          onChange={(e) => handleInputChange(row.id, index, 'hasilDicapai', e.target.value)}
                          placeholder="Hasil yang ingin dicapai..."
                          className="w-full min-h-[70px] bg-transparent resize-none focus:outline-none text-sm placeholder:text-slate-200 no-print leading-relaxed"
                        />
                        <div className="hidden print:block text-[10px] whitespace-pre-wrap leading-relaxed">{activity.hasilDicapai}</div>
                      </td>

                      <td className="p-3 border-b border-r border-slate-200 align-top">
                        <input
                          type="text"
                          value={activity.jumlahPeserta}
                          onChange={(e) => handleInputChange(row.id, index, 'jumlahPeserta', e.target.value)}
                          placeholder="Jumlah peserta / volume..."
                          className="w-full bg-transparent focus:outline-none text-sm placeholder:text-slate-200 no-print"
                        />
                        <div className="hidden print:block text-[10px] whitespace-pre-wrap">{activity.jumlahPeserta}</div>
                      </td>

                      <td className="p-3 border-b border-r border-slate-200 align-top">
                        <input
                          type="text"
                          value={activity.waktuPelaksanaan}
                          onChange={(e) => handleInputChange(row.id, index, 'waktuPelaksanaan', e.target.value)}
                          placeholder="Waktu pelaksanaan..."
                          className="w-full bg-transparent focus:outline-none text-sm placeholder:text-slate-200 no-print"
                        />
                        <div className="hidden print:block text-[10px] whitespace-pre-wrap">{activity.waktuPelaksanaan}</div>
                      </td>

                      <td className="p-3 border-b border-r border-slate-200 align-top">
                        <input
                          type="text"
                          value={activity.anggaran}
                          onChange={(e) => handleInputChange(row.id, index, 'anggaran', e.target.value)}
                          placeholder="Anggaran..."
                          className="w-full bg-transparent focus:outline-none text-sm placeholder:text-slate-200 no-print font-mono font-bold text-slate-700"
                        />
                        <div className="hidden print:block text-[10px] font-bold whitespace-pre-wrap">{activity.anggaran}</div>
                      </td>

                      <td className="p-3 border-b border-slate-200 align-top">
                        <textarea
                          value={activity.keterangan}
                          onChange={(e) => handleInputChange(row.id, index, 'keterangan', e.target.value)}
                          placeholder="Keterangan tambahan..."
                          className="w-full min-h-[70px] bg-transparent resize-none focus:outline-none text-sm placeholder:text-slate-200 no-print leading-relaxed"
                        />
                        <div className="hidden print:block text-[10px] whitespace-pre-wrap leading-relaxed">{activity.keterangan}</div>
                      </td>
                    </tr>
                  ));
                })}
              </tbody>
            </table>
          </div>
          
          <footer className="mt-8 pb-12 text-center no-print">
            <p className="text-slate-400 text-xs">© 2026 Majelis Rakyat Papua | Sistem Pengisian Program Kerja Terintegrasi</p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default App;
