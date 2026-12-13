import type { LocaleCode, ServiceCategory } from '../types';

export type ServiceCategoryKind =
  | 'homestay'
  | 'diving'
  | 'trip'
  | 'boat_ticket'
  | 'transport_land'
  | 'transport_boat'
  | 'merchandise'
  | 'general';

export interface CategorySpecField {
  key: string;
  labels: Record<LocaleCode, string>;
  placeholder: string;
}

export interface ServiceCategoryFormProfile {
  kind: ServiceCategoryKind;
  badgeTitle: string;
  subtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  locationLabel: string;
  locationPlaceholder: string;
  priceIdrLabel: string;
  priceUnitLabel: string;
  priceUnitPlaceholder: string;
  unitSuggestions: string[];
  showDuration: boolean;
  durationLabel: string;
  durationPlaceholder: string;
  showMeetingPoint: boolean;
  meetingPointLabel: string;
  meetingPointPlaceholder: string;
  showItinerary: boolean;
  itineraryTitle: string;
  itineraryPlaceholder: string;
  showExclusions: boolean;
  facilitiesLabel: string;
  facilitiesPlaceholder: string;
  exclusionsLabel: string;
  exclusionsPlaceholder: string;
  requirementsLabel: string;
  requirementsPlaceholder: string;
  additionalInfoLabel: string;
  additionalInfoPlaceholder: string;
  cancellationLabel: string;
  cancellationPlaceholder: string;
  defaultImage: string;
  specFields: CategorySpecField[];
}

export const CATEGORY_SPEC_FIELDS_BY_KEY: Record<string, CategorySpecField> = {
  room_type: {
    key: 'room_type',
    labels: {
      id: 'Tipe Kamar / Pondok',
      en: 'Room / Bungalow Type',
      it: 'Tipo di Camera / Bungalow',
      zh: '房型 / 水上屋类型',
      fr: 'Type de Chambre / Bungalow',
      ru: 'Тип номера / бунгало',
    },
    placeholder: 'Contoh: Overwater Bungalow / Kamar Pantai',
  },
  max_guests: {
    key: 'max_guests',
    labels: {
      id: 'Kapasitas Tamu per Unit',
      en: 'Max Guests per Unit',
      it: 'Capacità Ospiti per Unità',
      zh: '每间可住人数',
      fr: 'Capacité par Unité',
      ru: 'Вместимость номера',
    },
    placeholder: 'Contoh: Maks. 2–3 tamu per bungalow',
  },
  meal_plan: {
    key: 'meal_plan',
    labels: {
      id: 'Paket Makan',
      en: 'Meal Plan',
      it: 'Trattamento Pasti',
      zh: '餐饮安排',
      fr: 'Formule Repas',
      ru: 'Питание',
    },
    placeholder: 'Contoh: Termasuk makan 3x sehari + teh/kopi',
  },
  checkin_checkout: {
    key: 'checkin_checkout',
    labels: {
      id: 'Jam Check-in & Check-out',
      en: 'Check-in & Check-out',
      it: 'Orari Check-in & Check-out',
      zh: '入住与退房时间',
      fr: 'Arrivée & Départ',
      ru: 'Заезд и выезд',
    },
    placeholder: 'Contoh: Check-in 13.00 WIT · Check-out 11.00 WIT',
  },
  dive_spots: {
    key: 'dive_spots',
    labels: {
      id: 'Spot Selam Utama',
      en: 'Primary Dive Sites',
      it: 'Siti di Immersione Principali',
      zh: '主要潜点',
      fr: 'Sites de Plongée Principaux',
      ru: 'Основные дайв-сайты',
    },
    placeholder: 'Contoh: Cape Kri, Manta Sandy, Yenbuba',
  },
  dive_sessions: {
    key: 'dive_sessions',
    labels: {
      id: 'Jumlah Dive / Sesi',
      en: 'Dives / Sessions Included',
      it: 'Immersioni / Sessioni Incluse',
      zh: '包含潜次 / 场次',
      fr: 'Plongées / Sessions Incluses',
      ru: 'Количество погружений',
    },
    placeholder: 'Contoh: 2x Boat Dive / 3x Snorkeling Spot',
  },
  certification_level: {
    key: 'certification_level',
    labels: {
      id: 'Level Sertifikasi',
      en: 'Certification Level',
      it: 'Livello di Certificazione',
      zh: '潜水认证要求',
      fr: 'Niveau de Certification',
      ru: 'Требуемый сертификат',
    },
    placeholder: 'Contoh: Open Water / Pemula didampingi Guide',
  },
  gear_included: {
    key: 'gear_included',
    labels: {
      id: 'Perlengkapan Selam',
      en: 'Diving Equipment',
      it: 'Attrezzatura Subacquea',
      zh: '潜水装备说明',
      fr: 'Équipement de Plongée',
      ru: 'Снаряжение для дайвинга',
    },
    placeholder: 'Contoh: Tank & Weight termasuk · Full gear opsi sewa',
  },
  trip_type: {
    key: 'trip_type',
    labels: {
      id: 'Jenis Trip',
      en: 'Trip Format',
      it: 'Formato Tour',
      zh: '行程类型',
      fr: 'Format du Circuit',
      ru: 'Формат тура',
    },
    placeholder: 'Contoh: Open Trip / Private Trip',
  },
  route_destinations: {
    key: 'route_destinations',
    labels: {
      id: 'Destinasi Utama',
      en: 'Main Destinations',
      it: 'Destinazioni Principali',
      zh: '主要景点路线',
      fr: 'Destinations Principales',
      ru: 'Основные локации',
    },
    placeholder: 'Contoh: Piaynemo, Telaga Bintang, Pasir Timbul',
  },
  group_capacity: {
    key: 'group_capacity',
    labels: {
      id: 'Kuota / Kapasitas Peserta',
      en: 'Group Capacity',
      it: 'Capacità Gruppo',
      zh: '成团人数容量',
      fr: 'Capacité du Groupe',
      ru: 'Размер группы',
    },
    placeholder: 'Contoh: Min. 2 – Maks. 10 peserta',
  },
  boat_type: {
    key: 'boat_type',
    labels: {
      id: 'Armada Perahu / Kapal',
      en: 'Boat / Vessel Used',
      it: 'Imbarcazione Utilizzata',
      zh: '行程船只类型',
      fr: 'Bateau Utilisé',
      ru: 'Тип судна',
    },
    placeholder: 'Contoh: Speedboat Twin Engine 2x200PK',
  },
  vessel_route: {
    key: 'vessel_route',
    labels: {
      id: 'Rute Penyeberangan',
      en: 'Ferry Route',
      it: 'Rotta Traghetto',
      zh: '航线区间',
      fr: 'Itinéraire Maritime',
      ru: 'Маршрут парома',
    },
    placeholder: 'Contoh: Pelabuhan Sorong ↔ Pelabuhan Waisai',
  },
  vessel_name: {
    key: 'vessel_name',
    labels: {
      id: 'Nama Kapal / Operator',
      en: 'Vessel / Operator',
      it: 'Nave / Operatore',
      zh: '船名 / 运营方',
      fr: 'Navire / Opérateur',
      ru: 'Судно / Оператор',
    },
    placeholder: 'Contoh: KM Express Bahari / Marina Express',
  },
  ticket_class: {
    key: 'ticket_class',
    labels: {
      id: 'Kelas Tiket / Kabin',
      en: 'Ticket / Cabin Class',
      it: 'Classe Biglietto',
      zh: '舱位等级',
      fr: 'Classe de Billet',
      ru: 'Класс билета',
    },
    placeholder: 'Contoh: Ekonomi AC / VIP',
  },
  departure_times: {
    key: 'departure_times',
    labels: {
      id: 'Jam Keberangkatan',
      en: 'Departure Schedule',
      it: 'Orari di Partenza',
      zh: '出发时刻表',
      fr: 'Horaires de Départ',
      ru: 'Время отправления',
    },
    placeholder: 'Contoh: 09.00 WIT & 14.00 WIT setiap hari',
  },
  vehicle_type: {
    key: 'vehicle_type',
    labels: {
      id: 'Jenis Armada / Unit',
      en: 'Vehicle / Craft Type',
      it: 'Tipo di Veicolo / Mezzo',
      zh: '交通工具型号',
      fr: 'Type de Véhicule / Bateau',
      ru: 'Тип транспорта',
    },
    placeholder: 'Contoh: Speedboat 2x150PK / MPV Innova AC',
  },
  passenger_capacity: {
    key: 'passenger_capacity',
    labels: {
      id: 'Kapasitas Penumpang & Bagasi',
      en: 'Passenger & Luggage Capacity',
      it: 'Capacità Passeggeri e Bagagli',
      zh: '核载人数与行李',
      fr: 'Capacité Passagers & Bagages',
      ru: 'Вместимость и багаж',
    },
    placeholder: 'Contoh: Maks. 6 penumpang + 6 koper',
  },
  service_area: {
    key: 'service_area',
    labels: {
      id: 'Rute / Jangkauan Area',
      en: 'Service Route / Coverage',
      it: 'Area / Rotta Servita',
      zh: '服务范围 / 路线',
      fr: 'Zone / Itinéraire Desservi',
      ru: 'Зона обслуживания',
    },
    placeholder: 'Contoh: Bandara DEO – Pelabuhan Sorong / Antar Pulau',
  },
  driver_fuel_policy: {
    key: 'driver_fuel_policy',
    labels: {
      id: 'Kebijakan BBM & Kru',
      en: 'Fuel & Crew Policy',
      it: 'Carburante & Equipaggio',
      zh: '燃油与船员/司机说明',
      fr: 'Carburant & Équipage',
      ru: 'Топливо и экипаж',
    },
    placeholder: 'Contoh: Sudah termasuk BBM & Supir/Motoris lokal',
  },
  product_variant: {
    key: 'product_variant',
    labels: {
      id: 'Varian / Ukuran / Motif',
      en: 'Variant / Size / Style',
      it: 'Variante / Misura / Motivo',
      zh: '款式 / 规格 / 尺寸',
      fr: 'Variante / Taille / Motif',
      ru: 'Вариант / Размер',
    },
    placeholder: 'Contoh: Noken Rajut M/L + Kopi Arabika 250g',
  },
  package_weight: {
    key: 'package_weight',
    labels: {
      id: 'Berat & Isi Kemasan',
      en: 'Weight & Packaging',
      it: 'Peso e Confezione',
      zh: '重量与包装内容',
      fr: 'Poids & Emballage',
      ru: 'Вес и упаковка',
    },
    placeholder: 'Contoh: ± 500 gram · Kemasan vakum aman bagasi',
  },
  artisan_origin: {
    key: 'artisan_origin',
    labels: {
      id: 'Asal Pengrajin / Daerah',
      en: 'Artisan / Origin',
      it: 'Origine / Artigiani',
      zh: '产地 / 手工艺来源',
      fr: 'Origine Artisanale',
      ru: 'Происхождение / Мастера',
    },
    placeholder: 'Contoh: Mama-mama Pengrajin Papua & Petani Arfak',
  },
  shipping_pickup: {
    key: 'shipping_pickup',
    labels: {
      id: 'Opsi Ambil / Pengiriman',
      en: 'Pickup / Shipping Options',
      it: 'Ritiro / Spedizione',
      zh: '自提 / 邮寄方式',
      fr: 'Retrait / Livraison',
      ru: 'Самовывоз / Доставка',
    },
    placeholder: 'Contoh: Ambil di Waisai/Sorong atau Kirim Ekspedisi',
  },
};

export function getCategorySpecLabel(fieldKey: string, locale: LocaleCode): string {
  const field = CATEGORY_SPEC_FIELDS_BY_KEY[fieldKey];
  if (!field) return fieldKey.replace(/_/g, ' ');
  return field.labels[locale] || field.labels.id;
}

export function resolveCategoryKind(categorySlug?: string, categoryName?: string): ServiceCategoryKind {
  const text = `${categorySlug || ''} ${categoryName || ''}`.toLowerCase();
  if (/akomodasi|accommodation|alloggi|hébergement|размещение|homestay|resort|penginapan|villa|bungalow|lodge/.test(text)) return 'homestay';
  if (/diving|snorkeling|dive|selam/.test(text)) return 'diving';
  if (/tiket|kapal|ferry/.test(text) && !/speedboat/.test(text)) return 'boat_ticket';
  if (/speedboat|boat-charter|kapal-cepat-charter/.test(text)) return 'transport_boat';
  if (/transportasi|darat|mobil|sewa|antar|jemput/.test(text)) return 'transport_land';
  if (/merchandise|oleh-oleh|souvenir|kopi|noken|produk/.test(text)) return 'merchandise';
  if (/trip|tour|open-private|paket|wisata/.test(text)) return 'trip';
  return 'general';
}

export function getCategoryFormProfile(
  category?: Pick<ServiceCategory, 'slug' | 'name'> | null
): ServiceCategoryFormProfile {
  const kind = resolveCategoryKind(category?.slug, category?.name);
  const catName = category?.name || 'Layanan';

  switch (kind) {
    case 'homestay':
      return {
        kind,
        badgeTitle: 'Form Khusus: Akomodasi',
        subtitle: 'Input tipe kamar/pondok, paket makan, jam check-in/out, dan tarif menginap IDR.',
        nameLabel: 'Nama Akomodasi *',
        namePlaceholder: 'Contoh: Yenbeser Lagoon Overwater Homestay',
        locationLabel: 'Pulau / Kampung Lokasi *',
        locationPlaceholder: 'Contoh: Pulau Gam, Selat Dampier',
        priceIdrLabel: 'Harga Dasar Akomodasi (IDR) *',
        priceUnitLabel: 'Satuan Tarif Akomodasi',
        priceUnitPlaceholder: '/ orang / malam',
        unitSuggestions: ['/ orang / malam', '/ kamar / malam', '/ malam (termasuk makan 3x)'],
        showDuration: true,
        durationLabel: 'Ketentuan Menginap',
        durationPlaceholder: 'Contoh: Per Malam (Min. 1 malam)',
        showMeetingPoint: true,
        meetingPointLabel: 'Dermaga Jemput / Akses Kedatangan',
        meetingPointPlaceholder: 'Contoh: Dermaga Pelabuhan Waisai',
        showItinerary: false,
        itineraryTitle: '',
        itineraryPlaceholder: '',
        showExclusions: true,
        facilitiesLabel: 'Fasilitas Akomodasi (1 baris/poin)',
        facilitiesPlaceholder: 'Kamar overwater beranda laut\nMakan 3x sehari\nAir mineral & kopi/teh',
        exclusionsLabel: 'Belum Termasuk (1 baris/poin)',
        exclusionsPlaceholder: 'Tiket kapal Sorong–Waisai\nKartu konservasi BLUD',
        requirementsLabel: 'Ketentuan Tamu & Check-in (1 baris/poin)',
        requirementsPlaceholder: 'Bawa KTP / Paspor saat check-in\nKonfirmasi jam kapal dari Waisai',
        additionalInfoLabel: 'Catatan Akses Dermaga & Sinyal',
        additionalInfoPlaceholder: 'Info listrik jam malam, sinyal seluler, atau penjemputan perahu akomodasi...',
        cancellationLabel: 'Kebijakan Pembatalan Akomodasi',
        cancellationPlaceholder: 'Ketentuan reschedule atau refund pembatalan kamar...',
        defaultImage: '/src/assets/images/dampier_homestay_1796791820739.jpg',
        specFields: [
          CATEGORY_SPEC_FIELDS_BY_KEY.room_type,
          CATEGORY_SPEC_FIELDS_BY_KEY.max_guests,
          CATEGORY_SPEC_FIELDS_BY_KEY.meal_plan,
          CATEGORY_SPEC_FIELDS_BY_KEY.checkin_checkout,
        ],
      };

    case 'diving':
      return {
        kind,
        badgeTitle: 'Form Khusus: Diving & Snorkeling',
        subtitle: 'Input spot selam, jumlah dive/sesi, syarat sertifikasi, dan perlengkapan yang termasuk.',
        nameLabel: 'Nama Paket Diving / Snorkeling *',
        namePlaceholder: 'Contoh: Selat Dampier Reef Diving & Manta Trip',
        locationLabel: 'Kawasan Spot Selam *',
        locationPlaceholder: 'Contoh: Selat Dampier & Manta Sandy',
        priceIdrLabel: 'Tarif Paket Selam (IDR) *',
        priceUnitLabel: 'Satuan Tarif Penyelaman',
        priceUnitPlaceholder: '/ penyelam (2 dives)',
        unitSuggestions: ['/ penyelam', '/ orang (2 dives + perahu)', '/ peserta snorkeling'],
        showDuration: true,
        durationLabel: 'Durasi Sesi / Paket',
        durationPlaceholder: 'Contoh: Full Day (08.00–16.00 WIT)',
        showMeetingPoint: true,
        meetingPointLabel: 'Dive Center / Dermaga Kumpul',
        meetingPointPlaceholder: 'Contoh: Dermaga Waisai / Dive Center',
        showItinerary: true,
        itineraryTitle: 'Jadwal Sesi & Spot Penyelaman',
        itineraryPlaceholder: '08.00 Briefing & cek alat di dermaga\n09.30 Dive 1 di Cape Kri...',
        showExclusions: true,
        facilitiesLabel: 'Perlengkapan & Layanan Termasuk',
        facilitiesPlaceholder: '2x Boat Dive + Dive Guide\nTabung & pemberat\nMakan siang & air minum',
        exclusionsLabel: 'Tidak Termasuk (Sewa Full Gear / BLUD)',
        exclusionsPlaceholder: 'Sewa BCD & Regulator\nKartu konservasi BLUD Raja Ampat',
        requirementsLabel: 'Syarat Sertifikasi & Kesehatan',
        requirementsPlaceholder: 'Kartu sertifikasi Open Water (untuk diving)\nKondisi fit untuk aktivitas laut',
        additionalInfoLabel: 'Catatan Arus & Visibilitas Spot',
        additionalInfoPlaceholder: 'Info kondisi arus, ukuran alat selam, atau opsi underwater camera...',
        cancellationLabel: 'Kebijakan Cuaca & Pembatalan',
        cancellationPlaceholder: 'Penyesuaian spot atau jadwal bila cuaca/gelombang tidak aman...',
        defaultImage: '/src/assets/images/diving_coral_reef_1796791819771.jpg',
        specFields: [
          CATEGORY_SPEC_FIELDS_BY_KEY.dive_spots,
          CATEGORY_SPEC_FIELDS_BY_KEY.dive_sessions,
          CATEGORY_SPEC_FIELDS_BY_KEY.certification_level,
          CATEGORY_SPEC_FIELDS_BY_KEY.gear_included,
        ],
      };

    case 'trip':
      return {
        kind,
        badgeTitle: 'Form Khusus: Open Trip & Private Trip',
        subtitle: 'Input tipe trip, rute destinasi pulau, kapasitas peserta, armada kapal, dan itinerary lengkap.',
        nameLabel: 'Nama Paket Tour / Open Trip *',
        namePlaceholder: 'Contoh: Piaynemo, Telaga Bintang & Pasir Timbul',
        locationLabel: 'Wilayah / Gugusan Pulau *',
        locationPlaceholder: 'Contoh: Kepulauan Fam & Piaynemo',
        priceIdrLabel: 'Harga Paket Trip (IDR) *',
        priceUnitLabel: 'Satuan Tarif Trip',
        priceUnitPlaceholder: '/ orang atau / perahu',
        unitSuggestions: ['/ orang', '/ perahu (maks. 8 orang)', '/ peserta (3H2M)'],
        showDuration: true,
        durationLabel: 'Durasi Trip',
        durationPlaceholder: 'Contoh: 3 Hari 2 Malam / Full Day',
        showMeetingPoint: true,
        meetingPointLabel: 'Titik Kumpul (Meeting Point)',
        meetingPointPlaceholder: 'Contoh: Pelabuhan Waisai / Bandara Sorong',
        showItinerary: true,
        itineraryTitle: 'Itinerary Perjalanan / Rincian Rute',
        itineraryPlaceholder: 'Hari 1: Penjemputan & menuju Piaynemo\nHari 2: Telaga Bintang & Pasir Timbul...',
        showExclusions: true,
        facilitiesLabel: 'Fasilitas Termasuk dalam Paket',
        facilitiesPlaceholder: 'Speedboat & BBM\nMakan siang & air mineral\nGuide lokal & dokumentasi',
        exclusionsLabel: 'Tidak Termasuk',
        exclusionsPlaceholder: 'Tiket pesawat ke Sorong\nKartu konservasi BLUD Raja Ampat',
        requirementsLabel: 'Syarat & Persiapan Peserta',
        requirementsPlaceholder: 'KTP / Paspor berlaku\nSunblock ramah terumbu karang',
        additionalInfoLabel: 'Informasi Tambahan Trip',
        additionalInfoPlaceholder: 'Catatan titik jemput tambahan atau penyesuaian rute sesuai pasang surut...',
        cancellationLabel: 'Kebijakan Pembatalan & Reschedule',
        cancellationPlaceholder: 'Ketentuan refund DP, reschedule kuota, dan kondisi cuaca...',
        defaultImage: '/src/assets/images/hero_raja_ampat_1796791820892.jpg',
        specFields: [
          CATEGORY_SPEC_FIELDS_BY_KEY.trip_type,
          CATEGORY_SPEC_FIELDS_BY_KEY.route_destinations,
          CATEGORY_SPEC_FIELDS_BY_KEY.group_capacity,
          CATEGORY_SPEC_FIELDS_BY_KEY.boat_type,
        ],
      };

    case 'boat_ticket':
      return {
        kind,
        badgeTitle: 'Form Khusus: Tiket Kapal Sorong–Waisai',
        subtitle: 'Input rute pelabuhan, nama kapal, kelas tiket, jam keberangkatan, dan tarif tiket IDR.',
        nameLabel: 'Nama Layanan Tiket Kapal *',
        namePlaceholder: 'Contoh: Tiket Kapal Cepat Express Bahari Sorong–Waisai',
        locationLabel: 'Rute Pelabuhan *',
        locationPlaceholder: 'Contoh: Pelabuhan Sorong ↔ Pelabuhan Waisai',
        priceIdrLabel: 'Harga Tiket Dasar (IDR) *',
        priceUnitLabel: 'Satuan Tarif Tiket',
        priceUnitPlaceholder: '/ penumpang (Ekonomi)',
        unitSuggestions: ['/ penumpang', '/ tiket sekali jalan', '/ tiket PP'],
        showDuration: true,
        durationLabel: 'Estimasi Waktu Pelayaran',
        durationPlaceholder: 'Contoh: ± 2 jam perjalanan laut',
        showMeetingPoint: true,
        meetingPointLabel: 'Pelabuhan Keberangkatan / Loket Check-in',
        meetingPointPlaceholder: 'Contoh: Pelabuhan Rakyat Sorong (08.00 WIT)',
        showItinerary: false,
        itineraryTitle: '',
        itineraryPlaceholder: '',
        showExclusions: true,
        facilitiesLabel: 'Fasilitas Kapal & Layanan Koordinasi',
        facilitiesPlaceholder: 'Kabin ber-AC & kursi nyaman\nBantuan pengambilan tiket di loket\nKonfirmasi jadwal via WhatsApp',
        exclusionsLabel: 'Biaya Tambahan / Tidak Termasuk',
        exclusionsPlaceholder: 'Antar-jemput darat ke pelabuhan\nUpgrade kelas VIP (opsional)',
        requirementsLabel: 'Syarat Penumpang Kapal',
        requirementsPlaceholder: 'Foto KTP / Paspor untuk manifes kapal\nHadir 45 menit sebelum berangkat',
        additionalInfoLabel: 'Info Bagasi & Jadwal Musiman',
        additionalInfoPlaceholder: 'Catatan batas bagasi, jadwal kapal tambahan hari libur, dll...',
        cancellationLabel: 'Kebijakan Perubahan Jadwal Tiket',
        cancellationPlaceholder: 'Ketentuan ubah jam keberangkatan atau pembatalan tiket...',
        defaultImage: '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
        specFields: [
          CATEGORY_SPEC_FIELDS_BY_KEY.vessel_route,
          CATEGORY_SPEC_FIELDS_BY_KEY.vessel_name,
          CATEGORY_SPEC_FIELDS_BY_KEY.ticket_class,
          CATEGORY_SPEC_FIELDS_BY_KEY.departure_times,
        ],
      };

    case 'transport_boat':
      return {
        kind,
        badgeTitle: 'Form Khusus: Transportasi Speedboat',
        subtitle: 'Input spesifikasi speedboat, kapasitas penumpang, jangkauan rute pulau, dan kebijakan BBM/kru.',
        nameLabel: 'Nama Layanan Speedboat *',
        namePlaceholder: 'Contoh: Charter Speedboat Antar Pulau Raja Ampat',
        locationLabel: 'Area Perairan / Rute *',
        locationPlaceholder: 'Contoh: Waisai – Selat Dampier – Piaynemo',
        priceIdrLabel: 'Tarif Charter / Transfer Speedboat (IDR) *',
        priceUnitLabel: 'Satuan Tarif Speedboat',
        priceUnitPlaceholder: '/ trip atau / hari',
        unitSuggestions: ['/ trip', '/ hari (maks. 8 penumpang)', '/ transfer antar pulau'],
        showDuration: true,
        durationLabel: 'Durasi Charter / Estimasi Rute',
        durationPlaceholder: 'Contoh: Full Day (08.00–17.00 WIT) / Per Transfer',
        showMeetingPoint: true,
        meetingPointLabel: 'Dermaga Penjemputan Awal',
        meetingPointPlaceholder: 'Contoh: Dermaga Waisai / Dermaga Resort',
        showItinerary: false,
        itineraryTitle: '',
        itineraryPlaceholder: '',
        showExclusions: true,
        facilitiesLabel: 'Kelengkapan Keselamatan & Layanan Kapal',
        facilitiesPlaceholder: 'Life jacket standar lengkap\nMotoris & ABK berpengalaman\nKotak P3K & dry bag',
        exclusionsLabel: 'Belum Termasuk',
        exclusionsPlaceholder: 'Biaya sandar dermaga resort tertentu\nKartu konservasi BLUD',
        requirementsLabel: 'Ketentuan Penumpang & Cuaca',
        requirementsPlaceholder: 'Daftar nama penumpang untuk izin berlayar\nPatuhi arahan keselamatan motoris',
        additionalInfoLabel: 'Catatan Muatan & Kondisi Laut',
        additionalInfoPlaceholder: 'Info kapasitas koper/alat selam dan penyesuaian rute cuaca...',
        cancellationLabel: 'Kebijakan Pembatalan Charter',
        cancellationPlaceholder: 'Ketentuan reschedule bila cuaca buruk atau perubahan jadwal kapal...',
        defaultImage: '/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg',
        specFields: [
          CATEGORY_SPEC_FIELDS_BY_KEY.vehicle_type,
          CATEGORY_SPEC_FIELDS_BY_KEY.passenger_capacity,
          CATEGORY_SPEC_FIELDS_BY_KEY.service_area,
          CATEGORY_SPEC_FIELDS_BY_KEY.driver_fuel_policy,
        ],
      };

    case 'transport_land':
      return {
        kind,
        badgeTitle: 'Form Khusus: Transportasi Darat',
        subtitle: 'Input jenis mobil/armada, kapasitas penumpang & bagasi, rute jemput, serta kebijakan supir/BBM.',
        nameLabel: 'Nama Layanan Transportasi Darat *',
        namePlaceholder: 'Contoh: Penjemputan Bandara DEO Sorong – Pelabuhan',
        locationLabel: 'Kota / Area Operasional *',
        locationPlaceholder: 'Contoh: Kota Sorong / Waisai, Waigeo',
        priceIdrLabel: 'Tarif Sewa / Transfer Mobil (IDR) *',
        priceUnitLabel: 'Satuan Tarif Kendaraan',
        priceUnitPlaceholder: '/ mobil / sekali jalan',
        unitSuggestions: ['/ mobil', '/ sekali antar', '/ hari (12 jam)'],
        showDuration: true,
        durationLabel: 'Durasi Pemakaian / Jarak Tempuh',
        durationPlaceholder: 'Contoh: Sekali Jalan (± 20 menit) / Harian 12 Jam',
        showMeetingPoint: true,
        meetingPointLabel: 'Titik Penjemputan',
        meetingPointPlaceholder: 'Contoh: Pintu Kedatangan Bandara DEO Sorong',
        showItinerary: false,
        itineraryTitle: '',
        itineraryPlaceholder: '',
        showExclusions: true,
        facilitiesLabel: 'Fasilitas Kendaraan & Layanan',
        facilitiesPlaceholder: 'Mobil full AC bersih\nSupir lokal ramah & tepat waktu\nBantuan angkat bagasi',
        exclusionsLabel: 'Tidak Termasuk',
        exclusionsPlaceholder: 'Biaya overtime di luar jam sewa\nPengeluaran pribadi penumpang',
        requirementsLabel: 'Ketentuan Penjemputan',
        requirementsPlaceholder: 'Kirim nomor penerbangan / jadwal kapal\nInfo jumlah koper besar atau alat diving',
        additionalInfoLabel: 'Catatan Rute & Waktu Tunggu',
        additionalInfoPlaceholder: 'Info toleransi keterlambatan pesawat atau titik jemput hotel...',
        cancellationLabel: 'Kebijakan Pembatalan Transportasi',
        cancellationPlaceholder: 'Gratis ubah jam bila jadwal pesawat berubah...',
        defaultImage: '/src/assets/images/team_papua_field_1796791822819.jpg',
        specFields: [
          CATEGORY_SPEC_FIELDS_BY_KEY.vehicle_type,
          CATEGORY_SPEC_FIELDS_BY_KEY.passenger_capacity,
          CATEGORY_SPEC_FIELDS_BY_KEY.service_area,
          CATEGORY_SPEC_FIELDS_BY_KEY.driver_fuel_policy,
        ],
      };

    case 'merchandise':
      return {
        kind,
        badgeTitle: 'Form Khusus: Merchandise & Oleh-oleh',
        subtitle: 'Input varian produk, berat & kemasan, asal pengrajin Papua, dan harga produk IDR.',
        nameLabel: 'Nama Produk / Paket Oleh-oleh *',
        namePlaceholder: 'Contoh: Paket Noken Asli & Kopi Pegunungan Papua',
        locationLabel: 'Lokasi Pengambilan / Asal Produk *',
        locationPlaceholder: 'Contoh: Waisai & Sorong, Papua Barat Daya',
        priceIdrLabel: 'Harga Produk / Paket (IDR) *',
        priceUnitLabel: 'Satuan Harga Produk',
        priceUnitPlaceholder: '/ paket atau / pcs',
        unitSuggestions: ['/ paket lengkap', '/ pcs', '/ kemasan 250g'],
        showDuration: false,
        durationLabel: '',
        durationPlaceholder: '',
        showMeetingPoint: false,
        meetingPointLabel: '',
        meetingPointPlaceholder: '',
        showItinerary: false,
        itineraryTitle: '',
        itineraryPlaceholder: '',
        showExclusions: false,
        facilitiesLabel: 'Isi Paket & Spesifikasi Produk (1 baris/poin)',
        facilitiesPlaceholder: '1x Noken rajutan tangan asli Papua\n1x Kopi Arabika Pegunungan 250g\nKemasan aman dibawa kabin',
        exclusionsLabel: '',
        exclusionsPlaceholder: '',
        requirementsLabel: 'Ketentuan Pemesanan & Pengiriman (1 baris/poin)',
        requirementsPlaceholder: 'Pesan minimal H-1 untuk pengambilan di Sorong/Waisai\nTersedia kirim ke seluruh Indonesia',
        additionalInfoLabel: 'Catatan Stok & Varian Warna/Motif',
        additionalInfoPlaceholder: 'Info motif noken buatan tangan bervariasi atau opsi bungkus kado...',
        cancellationLabel: 'Kebijakan Retur & Pembatalan Pesanan',
        cancellationPlaceholder: 'Ketentuan penukaran bila barang rusak saat pengiriman...',
        defaultImage: '/src/assets/images/team_papua_field_1796791822819.jpg',
        specFields: [
          CATEGORY_SPEC_FIELDS_BY_KEY.product_variant,
          CATEGORY_SPEC_FIELDS_BY_KEY.package_weight,
          CATEGORY_SPEC_FIELDS_BY_KEY.artisan_origin,
          CATEGORY_SPEC_FIELDS_BY_KEY.shipping_pickup,
        ],
      };

    default:
      return {
        kind: 'general',
        badgeTitle: `Form Kategori: ${catName}`,
        subtitle: 'Lengkapi rincian layanan, harga dasar database (IDR), fasilitas, dan ketentuan.',
        nameLabel: `Nama ${catName} *`,
        namePlaceholder: `Contoh: Layanan ${catName} Raja Ampat`,
        locationLabel: 'Lokasi Layanan *',
        locationPlaceholder: 'Contoh: Waisai, Raja Ampat',
        priceIdrLabel: 'Harga Dasar Database (IDR) *',
        priceUnitLabel: 'Satuan / Keterangan Tarif',
        priceUnitPlaceholder: '/ orang atau / paket',
        unitSuggestions: ['/ orang', '/ paket', '/ unit'],
        showDuration: true,
        durationLabel: 'Durasi Layanan',
        durationPlaceholder: 'Contoh: 1 Hari / Per Sesi',
        showMeetingPoint: true,
        meetingPointLabel: 'Titik Kumpul / Lokasi Layanan',
        meetingPointPlaceholder: 'Contoh: Pelabuhan Waisai',
        showItinerary: true,
        itineraryTitle: 'Rincian Aktivitas / Itinerary',
        itineraryPlaceholder: 'Tulis rincian aktivitas atau tahapan layanan...',
        showExclusions: true,
        facilitiesLabel: 'Fasilitas Termasuk (1 baris/poin)',
        facilitiesPlaceholder: 'Pemandu lokal\nDokumentasi\nAir mineral',
        exclusionsLabel: 'Tidak Termasuk (1 baris/poin)',
        exclusionsPlaceholder: 'Tiket pesawat ke Sorong\nPengeluaran pribadi',
        requirementsLabel: 'Syarat & Persiapan (1 baris/poin)',
        requirementsPlaceholder: 'KTP / Paspor berlaku',
        additionalInfoLabel: 'Informasi Tambahan',
        additionalInfoPlaceholder: 'Catatan tambahan untuk wisatawan...',
        cancellationLabel: 'Kebijakan Pembatalan',
        cancellationPlaceholder: 'Ketentuan reschedule atau pembatalan...',
        defaultImage: '/src/assets/images/dampier_homestay_1796791820739.jpg',
        specFields: [],
      };
  }
}

export function sanitizeCategoryDetails(
  raw?: Record<string, unknown> | null
): Record<string, string> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    const key = String(k || '').trim();
    const val = typeof v === 'string' ? v.trim() : String(v ?? '').trim();
    if (key && val) {
      result[key] = val;
    }
  }
  return result;
}

/**
 * When an admin updates the DB `price_idr` on a service whose `price_label`
 * previously embedded the old IDR price (e.g. "Rp650.000 / malam"), update the
 * embedded number automatically unless the label has multiple price tiers.
 */
export function syncPriceLabelWithIdr(
  currentLabel: string,
  prevIdr: number | null | undefined,
  nextIdr: number | null
): string {
  const trimmed = (currentLabel || '').trim();
  if (!trimmed || nextIdr === null || !Number.isFinite(nextIdr) || nextIdr < 0) {
    return currentLabel;
  }
  const rpMatches = trimmed.match(/\bRp\.?\s*\d[\d.,]*/gi) || [];
  if (rpMatches.length === 1 && prevIdr !== null && prevIdr !== undefined && Number.isFinite(prevIdr)) {
    const formattedNext = `Rp${new Intl.NumberFormat('id-ID').format(Math.round(nextIdr))}`;
    return trimmed.replace(/\bRp\.?\s*\d[\d.,]*/i, formattedNext);
  }
  return currentLabel;
}
