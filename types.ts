
export type AlatKelengkapanId = 'lembaga' | 'pokja-adat' | 'pokja-perempuan' | 'pokja-agama' | 'dewan-kehormatan' | 'panitia-musyawarah' | 'panitia-rumah-tangga';

export interface Classification {
  id: string;
  no: string;
  name: string;
  code?: string;
  isHeader?: boolean;
}

export interface ActivityData {
  namaKegiatan: string;
  hasilDicapai: string;
  jumlahPeserta: string;
  waktuPelaksanaan: string;
  anggaran: string;
  keterangan: string;
}

export interface FormState {
  [alatKelengkapanId: string]: {
    [classificationId: string]: ActivityData[];
  };
}

export interface AlatKelengkapanInfo {
  id: AlatKelengkapanId;
  label: string;
  prefix: string;
}
