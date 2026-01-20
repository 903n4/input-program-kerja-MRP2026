
import { Classification, AlatKelengkapanInfo } from './types';

export const ALAT_KELENGKAPAN_LIST: AlatKelengkapanInfo[] = [
  { id: 'lembaga', label: 'Lembaga', prefix: 'A.' },
  { id: 'pokja-adat', label: 'Pokja Adat', prefix: 'B.' },
  { id: 'pokja-perempuan', label: 'Pokja Perempuan', prefix: 'C.' },
  { id: 'pokja-agama', label: 'Pokja Agama', prefix: 'D.' },
  { id: 'dewan-kehormatan', label: 'Dewan Kehormatan', prefix: 'E.' },
  { id: 'panitia-musyawarah', label: 'Panitia Musyawarah', prefix: 'F.' },
  { id: 'panitia-rumah-tangga', label: 'Panitia Urusan Rumah Tangga', prefix: 'G.' },
];

export const TEMPLATE_CLASSIFICATIONS: Classification[] = [
  // Section A
  { id: 'sec-a', no: 'A.', name: 'PELAKSANAAN TUGAS DAN WEWENANG', isHeader: true },
  { id: 'a-i', no: 'I.', name: 'PEMBERIAN SARAN, PERTIMBANGAN DAN PERSETUJUAN', code: '(9 02 02 3.01 0001)' },
  { id: 'a-ii', no: 'II.', name: 'PENYALURAN ASPIRASI PENGADUAN MASYARAKAT ADAT, UMAT BERAGAMA, KAUM PEREMPUAN, DAN MASYARAKAT PADA UMUMNYA', code: '(9 02 02 3.01 0002)' },
  { id: 'a-iii', no: 'III.', name: 'FASILITASI DAN PENYELESAIAN PERMASALAHAN BERDASARKAN ASPIRASI DAN PENGADUAN MASYARAKAT ADAT, UMAT BERAGAMA, KAUM PEREMPUAN, DAN MASYARAKAT PADA UMUMNYA', code: '(9 02 02 3.01 0003)' },
  { id: 'a-iv', no: 'IV.', name: 'ORIENTASI MRP', code: '(9 02 02 3.01 0004)' },
  { id: 'a-v', no: 'V.', name: 'PENYUSUNAN PERATURAN MRP', code: '(9 02 02 3.01 0005)' },
  { id: 'a-vi', no: 'VI.', name: 'PENUNJANG FUNGSI ALAT KELENGKAPAN', code: '(9 02 02 3.01 0006)' },
  { id: 'a-vii', no: 'VII.', name: 'PUBLIKASI DAN DOKUMENTASI PELAKSANAAN TUGAS MRP', code: '(9 02 02 3.01 0007)' },
  { id: 'a-viii', no: 'VIII.', name: 'FASILITASI TUGAS PIMPINAN MRP', code: '(9 02 02 3.01 0008)' },
  
  // Section B
  { id: 'sec-b', no: 'B.', name: 'PELAKSANAAN HAK DAN KEWAJIBAN', isHeader: true },
  { id: 'b-i', no: 'I.', name: 'PELAKSANAAN HAK KEUANGAN PIMPINAN DAN ANGGOTA', code: '(9 02 02 3.02 0001)' },
  { id: 'b-ii', no: 'II.', name: 'PELAKSANAAN HAK DALAM PERMINTAAN KETERANGAN', code: '(9 02 02 3.02 0002)' },
  { id: 'b-iii', no: 'III.', name: 'PELAKSANAAN HAK DALAM PENINJAUAN KEMBALI PERDASI DAN PERGUB', code: '(9 02 02 3.02 0003)' },
  { id: 'b-iv', no: 'IV.', name: 'PELAKSANAAN HAK DALAM PENGAJUAN RENCANA ANGGARAN BELANJA MRP', code: '(9 02 02 3.02 0004)' },
  { id: 'b-v', no: 'V.', name: 'PENYUSUNAN PERATURAN MRP', code: '(9 02 02 3.02 0005)' },
  { id: 'b-vi', no: 'VI.', name: 'PENUNJANG FUNGSI ALAT KELENGKAPAN', code: '(9 02 02 3.02 0006)' },
  { id: 'b-vii', no: 'VII.', name: 'PELAKSANAAN KEWAJIBAN MEMPERTAHANKAN KEUTUHAN NKRI DAN MENGABDI KEPADA MASYARAKAT PAPUA', code: '(9 02 02 3.02 0007)' },
  { id: 'b-viii', no: 'VIII.', name: 'PELAKSANAAN KEWAJIBAN MENGAMALKAN PANCASILA DAN UUD 1945 SERTA PERATURAN PERUNDANG-UNDANGAN', code: '(9 02 02 3.02 0008)' },
  { id: 'b-ix', no: 'IX.', name: 'MONITORING PELESTARIAN PENYELENGGARAAN KEHIDUPAN ADAT BUDAYA ASLI PAPUA', code: '(9 02 02 3.02 0009)' },
  { id: 'b-x', no: 'X.', name: 'MONITORING KERUKUNAN KEHIDUPAN BERAGAMA', code: '(9 02 02 3.02 0010)' },
  { id: 'b-xi', no: 'XI.', name: 'MONITORING PEMBERDAYAAN PEREMPUAN', code: '(9 02 02 3.02 0011)' },
  { id: 'b-xii', no: 'XII.', name: 'PENINGKATAN KAPASITAS MRP', code: '(9 02 02 3.02 0012)' },
  { id: 'b-xiii', no: 'XIII.', name: 'PEMBENTUKAN MRP DI WILAYAH PEMEKARAN', code: '(9 02 02 3.02 0013)' },
];
