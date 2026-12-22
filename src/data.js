// Kalandra careers demo data library. Fictional company, people and candidates; deterministic so every load matches.
const TODAY = new Date(2026, 11, 22); // Tue 22 Dec 2026
const CO = { name: 'PT Kalandra Pangan Distribusi', short: 'Kalandra', city: 'Jakarta', wh: ['Cikarang', 'Surabaya'] };

const DEPTS = [
  { id: 'sales', name: 'Sales & Key Accounts' }, { id: 'ops', name: 'Warehouse & Logistics' }, { id: 'proc', name: 'Procurement' },
  { id: 'fin', name: 'Finance' }, { id: 'cq', name: 'Coffee Quality & Training' }, { id: 'data', name: 'Data & Technology' }, { id: 'ppl', name: 'People & Culture' },
];
const LOCS = ['Jakarta', 'Cikarang', 'Surabaya'];
const TYPES = ['Full-time', 'Contract', 'Internship'];

// busy: [weekday 1-5 or ISO date, from, to]
const STAFF = [
  { id: 'h1', name: 'Dewi Anggraini', role: 'Talent Acquisition Lead', c: '#2b7b77', busy: [[1, '09:00', '10:00'], ['2026-12-23', '13:00', '15:00']] },
  { id: 'h2', name: 'Yoga Prasetyo', role: 'Recruiter', c: '#0c5eb0', busy: [[2, '14:00', '16:00']] },
  { id: 'h3', name: 'Ratna Kusumawati', role: 'Head of People & Culture', c: '#8441a5', busy: [[1, '09:00', '12:00'], [4, '13:00', '17:00']] },
  { id: 'm1', name: 'Rahmat Siregar', role: 'Head of Procurement', c: '#4d4cb3', busy: [[3, '09:00', '12:00'], ['2026-12-28', '09:00', '17:00']] },
  { id: 'm2', name: 'Irwan Maulana', role: 'Head of Sales, HoReCa', c: '#a2670b', busy: [[2, '09:00', '11:00'], [5, '09:00', '11:00']] },
  { id: 'm3', name: 'Fajar Nugroho', role: 'Warehouse Manager, Cikarang', c: '#238632', busy: [[1, '07:00', '10:00'], [3, '07:00', '10:00']] },
  { id: 'm4', name: 'Sekar Ayuningtyas', role: 'Finance Controller', c: '#964abc', busy: [['2026-12-29', '09:00', '17:00']] },
  { id: 'm5', name: 'Tania Wijaya', role: 'Head of Coffee Quality', c: '#aa322b', busy: [[3, '09:00', '13:00']] },
  { id: 'm6', name: 'Andi Gunawan', role: 'Head of Data & Technology', c: '#1e722b', busy: [[1, '09:00', '10:30'], ['2026-12-23', '09:00', '12:00']] },
  { id: 'm7', name: 'Budi Santoso', role: 'Logistics Manager, Surabaya', c: '#616163', busy: [[4, '08:00', '12:00']] },
];
const ME_STAFF = 'h1', HR_HEAD = 'h3';
const HOLIDAYS = { '2026-12-24': 'Christmas Eve (collective leave)', '2026-12-25': 'Christmas Day', '2027-01-01': "New Year's Day" };

const STAGES = ['applied', 'screen', 'hr', 'test', 'user', 'offer', 'hired'];
const STAGE = {
  applied: { n: 'Applied', c: 'Received', h: 'grey' }, screen: { n: 'Screening', c: 'Being reviewed', h: 'blue' }, hr: { n: 'HR interview', c: 'HR interview', h: 'indigo' },
  test: { n: 'Test', c: 'Assessment', h: 'indigo' }, user: { n: 'User interview', c: 'Interview with the team', h: 'purple' }, offer: { n: 'Offer', c: 'Offer', h: 'orange' },
  hired: { n: 'Hired', c: 'Welcome aboard', h: 'green' }, rejected: { n: 'Rejected', c: 'Not progressing', h: 'red' }, withdrawn: { n: 'Withdrawn', c: 'Withdrawn', h: 'grey' },
};
const COMP = { hr: ['Motivation', 'Communication', 'Culture add', 'Salary fit'], test: ['Accuracy', 'Speed', 'Domain knowledge'], user: ['Role knowledge', 'Problem solving', 'Customer focus', 'Teamwork'] };
const RECS = ['Strong no', 'No', 'Yes', 'Strong yes'];
const SOURCES = ['Career site', 'LinkedIn', 'JobStreet', 'Glints', 'Referral', 'Campus', 'Talent pool'];
const NOTICE = ['Immediately', '2 weeks', '1 month', '2 months', '3 months'];
const EDU = ['SMA/SMK', 'D3', 'D4/S1', 'S2'];
const BANKS = ['BCA', 'Mandiri', 'BNI', 'BRI', 'CIMB Niaga', 'Permata', 'BSI'];
const BENEFITS = ['BPJS Kesehatan & Ketenagakerjaan', 'THR (religious holiday bonus)', 'Private health insurance after probation', '12 days annual leave', 'Free coffee, obviously'];

const q = (id, en, idt, type, ko) => ({ id, q: { en, id: idt }, type, ko: ko ?? null });
const B = (en, id) => ({ en, id });
const JOBS = [
  { id: 'j1', title: 'Key Account Executive, HoReCa', dept: 'sales', loc: 'Jakarta', type: 'Full-time', mode: 'On-site', min: 9e6, max: 14e6, posted: '2026-11-16', status: 'open', hm: 'm2', rec: 'h1', n: 2,
    resp: B(['Grow a portfolio of 60+ cafés, restaurants and hotels in South Jakarta', 'Run tastings and menu proposals with our coffee team', 'Negotiate price lists and payment terms within policy', 'Hit monthly volume and collection targets'], ['Mengembangkan portofolio 60+ kafe, restoran dan hotel di Jakarta Selatan', 'Menjalankan tasting dan usulan menu bersama tim kopi', 'Negosiasi daftar harga dan termin pembayaran sesuai kebijakan', 'Mencapai target volume dan penagihan bulanan']),
    req: B(['2+ years B2B sales, ideally food service', 'Own motorbike and SIM C', 'Comfortable presenting to owners and chefs', 'Basic Excel'], ['Pengalaman 2+ tahun penjualan B2B, idealnya food service', 'Punya motor dan SIM C', 'Percaya diri presentasi ke pemilik dan chef', 'Excel dasar']),
    qs: [q('q1', 'Do you have a SIM C and your own motorbike?', 'Apakah Anda punya SIM C dan motor sendiri?', 'yn', 'yes'), q('q2', 'How many years have you sold to cafés, restaurants or hotels?', 'Berapa tahun Anda menjual ke kafe, restoran atau hotel?', 'num', 1), q('q3', 'Your biggest account and what you sold them', 'Akun terbesar Anda dan apa yang Anda jual', 'txt')] },
  { id: 'j2', title: 'Warehouse Supervisor', dept: 'ops', loc: 'Cikarang', type: 'Full-time', mode: 'On-site', min: 8e6, max: 11e6, posted: '2026-10-28', status: 'open', hm: 'm3', rec: 'h2', n: 1,
    resp: B(['Lead a 25-person shift: receiving, put-away, picking, dispatch', 'Keep cold-chain (2–8 °C) logs and FEFO rotation', 'Own stock accuracy and weekly cycle counts', 'Coach team leaders on safety'], ['Memimpin shift 25 orang: penerimaan, put-away, picking, pengiriman', 'Menjaga log rantai dingin (2–8 °C) dan rotasi FEFO', 'Bertanggung jawab atas akurasi stok dan cycle count mingguan', 'Membina team leader soal keselamatan kerja']),
    req: B(['3+ years warehouse, 1+ as supervisor', 'WMS experience', 'Willing to work rotating shifts', 'Forklift SIO is a plus'], ['3+ tahun gudang, 1+ sebagai supervisor', 'Pengalaman WMS', 'Bersedia shift bergilir', 'SIO forklift nilai tambah']),
    qs: [q('q1', 'Are you willing to work rotating shifts, including nights?', 'Bersediakah Anda shift bergilir, termasuk malam?', 'yn', 'yes'), q('q2', 'Do you hold a forklift SIO?', 'Apakah Anda punya SIO forklift?', 'yn'), q('q3', 'Years as a warehouse supervisor', 'Berapa tahun sebagai supervisor gudang', 'num', 1)] },
  { id: 'j3', title: 'Procurement Officer', dept: 'proc', loc: 'Jakarta', type: 'Full-time', mode: 'Hybrid', min: 8e6, max: 12e6, posted: '2026-11-25', status: 'open', hm: 'm1', rec: 'h1', n: 1,
    resp: B(['Source and onboard suppliers of coffee, dairy and packaging', 'Run quotations and compare total landed cost', 'Check supplier documents (NIB, Halal, BPOM)', 'Track supplier performance per PO'], ['Mencari dan onboarding pemasok kopi, susu dan kemasan', 'Menjalankan penawaran dan membandingkan total landed cost', 'Memeriksa dokumen pemasok (NIB, Halal, BPOM)', 'Memantau kinerja pemasok per PO']),
    req: B(['2+ years procurement or purchasing', 'Food or FMCG background preferred', 'Good negotiation, firm on integrity', 'English for supplier email'], ['2+ tahun procurement atau purchasing', 'Diutamakan latar pangan atau FMCG', 'Negosiasi baik, teguh soal integritas', 'Bahasa Inggris untuk email pemasok']),
    qs: [q('q1', 'Have you handled supplier onboarding documents?', 'Pernah menangani dokumen onboarding pemasok?', 'yn'), q('q2', 'Years in procurement', 'Berapa tahun di procurement', 'num', 2)] },
  { id: 'j4', title: 'Finance Staff, Accounts Payable', dept: 'fin', loc: 'Jakarta', type: 'Contract', mode: 'On-site', min: 6.5e6, max: 8.5e6, posted: '2026-11-30', status: 'open', hm: 'm4', rec: 'h2', n: 2,
    resp: B(['Match invoices to POs and goods receipts', 'Prepare weekly payment runs', 'Check e-Faktur and withholding tax', 'Answer supplier payment questions'], ['Mencocokkan invoice dengan PO dan penerimaan barang', 'Menyiapkan pembayaran mingguan', 'Memeriksa e-Faktur dan pemotongan pajak', 'Menjawab pertanyaan pembayaran pemasok']),
    req: B(['D3/S1 Accounting', '1+ year AP or tax', 'Brevet A/B is a plus', 'Accurate and calm at month-end'], ['D3/S1 Akuntansi', '1+ tahun AP atau pajak', 'Brevet A/B nilai tambah', 'Teliti dan tenang saat tutup buku']),
    qs: [q('q1', 'Do you have Brevet A/B?', 'Apakah Anda punya Brevet A/B?', 'yn'), q('q2', 'Which accounting systems have you used?', 'Sistem akuntansi apa yang pernah Anda pakai?', 'txt')] },
  { id: 'j5', title: 'Delivery Driver (SIM B1)', dept: 'ops', loc: 'Surabaya', type: 'Full-time', mode: 'On-site', min: 5.2e6, max: 6e6, posted: '2026-10-12', status: 'open', hm: 'm7', rec: 'h2', n: 3,
    resp: B(['Deliver to 15–25 cafés and hotels a day on set routes', 'Check goods and get proof of delivery in the app', 'Keep the truck and chiller clean', 'Collect COD payments'], ['Mengantar ke 15–25 kafe dan hotel per hari sesuai rute', 'Memeriksa barang dan mengambil bukti terima di aplikasi', 'Menjaga truk dan chiller tetap bersih', 'Menagih pembayaran COD']),
    req: B(['Valid SIM B1', 'Knows Surabaya and Sidoarjo', 'Uses a smartphone app', 'Polite with customers'], ['SIM B1 aktif', 'Hafal Surabaya dan Sidoarjo', 'Bisa memakai aplikasi di HP', 'Sopan kepada pelanggan']),
    qs: [q('q1', 'Do you hold a valid SIM B1?', 'Apakah Anda punya SIM B1 yang masih berlaku?', 'yn', 'yes'), q('q2', 'Years driving a box truck', 'Berapa tahun mengemudi truk box', 'num')] },
  { id: 'j6', title: 'Barista Trainer', dept: 'cq', loc: 'Jakarta', type: 'Full-time', mode: 'On-site', min: 7e6, max: 10e6, posted: '2026-11-09', status: 'open', hm: 'm5', rec: 'h1', n: 1,
    resp: B(['Train customer baristas on espresso, milk and new menus', 'Dial in machines at new outlets', 'Run cuppings for the sales team', 'Write simple recipe cards'], ['Melatih barista pelanggan soal espresso, susu dan menu baru', 'Dial-in mesin di outlet baru', 'Menjalankan cupping untuk tim sales', 'Menulis kartu resep sederhana']),
    req: B(['3+ years as barista or head barista', 'Can teach groups', 'Willing to travel Java and Bali about 30% of the time', 'Latte art'], ['3+ tahun sebagai barista atau head barista', 'Bisa mengajar kelompok', 'Bersedia dinas ke Jawa dan Bali sekitar 30% waktu', 'Latte art']),
    qs: [q('q1', 'Are you willing to travel about 30% of the time?', 'Bersediakah Anda dinas luar kota sekitar 30% waktu?', 'yn', 'yes'), q('q2', 'Years behind the bar', 'Berapa tahun sebagai barista', 'num', 2)] },
  { id: 'j7', title: 'Data Analyst', dept: 'data', loc: 'Jakarta', type: 'Full-time', mode: 'Hybrid', min: 10e6, max: 15e6, posted: '2026-11-20', status: 'open', hm: 'm6', rec: 'h1', n: 1,
    resp: B(['Build sales, margin and stock dashboards', 'Forecast demand per SKU and route', 'Clean data from ERP and the order app', 'Explain numbers to non-analysts'], ['Membuat dasbor penjualan, margin dan stok', 'Memperkirakan permintaan per SKU dan rute', 'Membersihkan data dari ERP dan aplikasi order', 'Menjelaskan angka ke non-analis']),
    req: B(['2+ years with SQL', 'Python or R', 'A BI tool (Looker Studio, Power BI, Metabase)', 'Clear writing'], ['2+ tahun memakai SQL', 'Python atau R', 'Satu tool BI (Looker Studio, Power BI, Metabase)', 'Menulis dengan jelas']),
    qs: [q('q1', 'Years writing SQL', 'Berapa tahun menulis SQL', 'num', 1), q('q2', 'Link or short description of one analysis you are proud of', 'Tautan atau deskripsi singkat satu analisis yang Anda banggakan', 'txt')] },
  { id: 'j8', title: 'Inside Sales (Telesales)', dept: 'sales', loc: 'Surabaya', type: 'Full-time', mode: 'On-site', min: 5.5e6, max: 7e6, posted: '2026-12-07', status: 'open', hm: 'm2', rec: 'h2', n: 2,
    resp: B(['Call and WhatsApp existing customers for reorders', 'Reactivate customers who stopped ordering', 'Enter orders accurately in the order app', 'Pass hot leads to key account executives'], ['Menelepon dan WA pelanggan untuk reorder', 'Mengaktifkan kembali pelanggan yang berhenti order', 'Input order dengan akurat di aplikasi order', 'Meneruskan prospek ke key account executive']),
    req: B(['1+ year telesales or customer service', 'Clear on the phone', 'Javanese is a plus', 'Target-minded'], ['1+ tahun telesales atau customer service', 'Jelas saat menelepon', 'Bahasa Jawa nilai tambah', 'Berorientasi target']),
    qs: [q('q1', 'Have you worked to a monthly sales target?', 'Pernah bekerja dengan target penjualan bulanan?', 'yn')] },
  { id: 'j9', title: 'Supply Chain Intern', dept: 'ops', loc: 'Cikarang', type: 'Internship', mode: 'On-site', min: 3e6, max: 3.5e6, posted: '2026-12-01', status: 'open', hm: 'm3', rec: 'h2', n: 2,
    resp: B(['Support stock counts and slotting projects', 'Update reports for the warehouse manager', 'Map one process and suggest improvements', '6 months, starting January'], ['Membantu stock count dan proyek slotting', 'Memperbarui laporan untuk warehouse manager', 'Memetakan satu proses dan memberi usulan perbaikan', '6 bulan, mulai Januari']),
    req: B(['Final-year student or fresh graduate in Industrial Engineering, Logistics or similar', 'Excel', 'Can commute to Cikarang', 'Curious and tidy'], ['Mahasiswa tingkat akhir atau fresh graduate Teknik Industri, Logistik atau sejenis', 'Excel', 'Bisa ke Cikarang', 'Ingin tahu dan rapi']),
    qs: [q('q1', 'Can you commit to 6 months, 5 days a week?', 'Bisakah Anda berkomitmen 6 bulan, 5 hari seminggu?', 'yn', 'yes')] },
  { id: 'j10', title: 'HR Generalist', dept: 'ppl', loc: 'Jakarta', type: 'Contract', mode: 'On-site', min: 7e6, max: 9e6, posted: '2026-09-21', status: 'closed', hm: 'h3', rec: 'h1', n: 1,
    resp: B(['Payroll inputs, BPJS and attendance', 'Onboarding and contracts', 'Employee questions'], ['Input payroll, BPJS dan absensi', 'Onboarding dan kontrak', 'Pertanyaan karyawan']),
    req: B(['2+ years HR generalist', 'Knows UU Cipta Kerja and PP 35/2021'], ['2+ tahun HR generalist', 'Paham UU Cipta Kerja dan PP 35/2021']), qs: [] },
  { id: 'j11', title: 'Area Sales Manager, Bali', dept: 'sales', loc: 'Surabaya', type: 'Full-time', mode: 'On-site', min: 15e6, max: 22e6, posted: '', status: 'draft', hm: 'm2', rec: 'h1', n: 1,
    resp: B(['Open and lead the Bali sales area'], ['Membuka dan memimpin area sales Bali']), req: B(['5+ years HoReCa sales, 2+ leading a team'], ['5+ tahun sales HoReCa, 2+ memimpin tim']), qs: [] },
];

// seeded random
let _s = 20261222; const rnd = () => ((_s = (_s * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = a => a[Math.floor(rnd() * a.length)];
const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const digits = n => Array.from({ length: n }, () => Math.floor(rnd() * 10)).join('');

const PAST = {
  sales: [['PT Mitra Boga Sentosa', 'Sales Executive'], ['CV Aroma Niaga', 'Account Executive'], ['PT Cahaya Retail Persada', 'Sales Supervisor']],
  ops: [['PT Lintas Logistik Prima', 'Warehouse Admin'], ['PT Gudang Sejuk Nusantara', 'Shift Leader'], ['CV Antar Cepat Jatim', 'Driver']],
  proc: [['PT Sinar Dapur Indonesia', 'Purchasing Staff'], ['PT Roti Pagi Makmur', 'Buyer']],
  fin: [['KAP Hartono & Rekan', 'Audit Associate'], ['PT Sinar Dapur Indonesia', 'AP Staff']],
  cq: [['Kopi Teras Senja', 'Head Barista'], ['Hotel Arunika Jakarta', 'Barista']],
  data: [['PT Pasar Daring Raya', 'Data Analyst'], ['PT Cahaya Retail Persada', 'BI Analyst']],
  ppl: [['PT Roti Pagi Makmur', 'HR Officer']],
};
const SCHOOLS = [['Universitas Indonesia', 'D4/S1'], ['Universitas Airlangga', 'D4/S1'], ['Politeknik Negeri Jakarta', 'D3'], ['Universitas Brawijaya', 'D4/S1'], ['Universitas Trisakti', 'D4/S1'], ['Institut Teknologi Sepuluh Nopember', 'D4/S1'], ['SMK Negeri 5 Surabaya', 'SMA/SMK'], ['Universitas Bina Nusantara', 'D4/S1']];
const MAJOR = { sales: 'Management', ops: 'Industrial Engineering', proc: 'Management', fin: 'Accounting', cq: 'Hospitality', data: 'Statistics', ppl: 'Psychology' };

// [cand id, name, job, stage (stage or 'rejected@i' / 'withdrawn@i'), days ago applied, source, flags]
const SEED = [
  ['c1', 'Ayu Lestari', 'j1', 'screen', 5, 'LinkedIn', ''], ['c5', 'Bagus Hermawan', 'j1', 'applied', 2, 'JobStreet', ''], ['c6', 'Citra Anindita', 'j1', 'hr', 12, 'Referral', 'conf'],
  ['c7', 'Eko Wahyudi', 'j1', 'rejected@1', 20, 'JobStreet', ''], ['c8', 'Fitri Handayani', 'j1', 'user', 18, 'LinkedIn', 'nocard'], ['c9', 'Galih Saputra', 'j1', 'applied', 1, 'Career site', 'ko'],
  ['c10', 'Hana Kartika', 'j1', 'test', 15, 'Glints', ''],
  ['c4', 'Dimas Pratama', 'j2', 'offer', 24, 'Referral', ''], ['c11', 'Indra Setiawan', 'j2', 'hr', 9, 'JobStreet', 'prop'], ['c12', 'Joko Susilo', 'j2', 'applied', 4, 'Career site', ''],
  ['c13', 'Kurnia Sari', 'j2', 'rejected@2', 16, 'JobStreet', ''], ['c14', 'Lukman Harahap', 'j2', 'screen', 6, 'LinkedIn', ''],
  ['c2', 'Putri Maharani', 'j3', 'hr', 10, 'LinkedIn', 'prop'], ['c15', 'Maya Puspita', 'j3', 'screen', 5, 'Career site', ''], ['c16', 'Nanda Firmansyah', 'j3', 'applied', 3, 'Glints', ''],
  ['c17', 'Oki Ramadhan', 'j3', 'user', 17, 'Referral', 'conf'], ['c18', 'Prita Ayuningsih', 'j3', 'withdrawn@2', 14, 'LinkedIn', ''],
  ['c19', 'Qori Amalia', 'j4', 'test', 11, 'JobStreet', ''], ['c20', 'Reza Mahendra', 'j4', 'applied', 6, 'Career site', ''], ['c21', 'Sinta Dewi', 'j4', 'offer', 21, 'LinkedIn', ''],
  ['c22', 'Teguh Prakoso', 'j4', 'rejected@1', 13, 'Glints', ''], ['c41', 'Kartika Sari', 'j4', 'hired', 28, 'Referral', ''],
  ['c23', 'Wahyu Nugraha', 'j5', 'hired', 30, 'Referral', ''], ['c24', 'Yudha Permana', 'j5', 'applied', 2, 'Career site', ''], ['c25', 'Agus Salim', 'j5', 'hr', 7, 'JobStreet', 'nocard'],
  ['c26', 'Cahyo Utomo', 'j5', 'applied', 5, 'Career site', 'ko'], ['c27', 'Hendra Kusuma', 'j5', 'screen', 4, 'Referral', ''],
  ['c28', 'Zahra Nuraini', 'j6', 'user', 14, 'LinkedIn', 'prop'], ['c29', 'Bella Safitri', 'j6', 'hr', 8, 'Career site', 'conf'], ['c30', 'Gita Paramitha', 'j6', 'applied', 1, 'Glints', ''],
  ['c31', 'Larasati Wulandari', 'j6', 'withdrawn@5', 26, 'Referral', 'declined'], ['c10', 'Hana Kartika', 'j6', 'screen', 3, 'Career site', ''],
  ['c3', 'Rizal Fahmi', 'j7', 'user', 16, 'LinkedIn', 'conf'], ['c32', 'Kevin Tanoto', 'j7', 'test', 10, 'Glints', ''], ['c33', 'Intan Permatasari', 'j7', 'screen', 3, 'Career site', ''],
  ['c34', 'Fikri Alamsyah', 'j7', 'applied', 0, 'LinkedIn', ''], ['c35', 'Desi Ratnasari', 'j7', 'rejected@3', 12, 'JobStreet', ''],
  ['c36', 'Mega Anggraeni', 'j8', 'applied', 2, 'JobStreet', ''], ['c37', 'Rangga Aditya', 'j8', 'screen', 5, 'Career site', ''], ['c38', 'Nur Aisyah', 'j8', 'hr', 6, 'Referral', 'conf'],
  ['c39', 'Umi Kalsum', 'j9', 'applied', 1, 'Campus', ''], ['c40', 'Vina Oktaviani', 'j9', 'screen', 3, 'Campus', ''], ['c42', 'Muhammad Rizki', 'j9', 'applied', 4, 'Campus', ''],
  ['c43', 'M. Rizki', 'j9', 'applied', 2, 'Glints', 'dup'],
  ['c44', 'Anisa Rahma', 'j10', 'hired', 40, 'LinkedIn', 'onb'], ['c45', 'Bayu Aji', 'j10', 'rejected@4', 35, 'JobStreet', ''],
];

const CANDS = [], APPS = [], INTS = [], OFFERS = [];
(() => {
  const city = j => j.loc === 'Cikarang' ? pick(['Bekasi', 'Cikarang', 'Jakarta']) : j.loc;
  const slotsAhead = [['2026-12-23', '10:00'], ['2026-12-28', '14:00'], ['2026-12-29', '10:00'], ['2026-12-30', '13:30']];
  let seq = 100, iseq = 1;
  SEED.forEach(([cid, name, jid, st, ago, src, fl], k) => {
    const j = JOBS.find(x => x.id === jid);
    let c = CANDS.find(x => x.id === cid);
    if (!c) {
      const first = name.toLowerCase().replace(/[^a-z ]/g, '').trim().split(' ');
      const yrs = j.type === 'Internship' ? 0 : 1 + Math.floor(rnd() * 6);
      const [sch, lvl] = j.id === 'j5' ? ['SMK Negeri 5 Surabaya', 'SMA/SMK'] : pick(SCHOOLS.filter(s => s[1] !== 'SMA/SMK'));
      const exp = []; let y = 2026;
      PAST[j.dept].slice(0, yrs ? Math.min(2, PAST[j.dept].length) : 0).forEach((p, i) => { const len = i ? Math.max(1, yrs - 2) : Math.min(yrs, 2); exp.push({ co: p[0], role: p[1], from: `${y - len}-0${1 + (k % 8)}`, to: i ? `${y}-0${1 + (k % 8)}` : '', d: '' }); y -= len; });
      exp.forEach((e, i) => { if (i) e.to = exp[i - 1].from; });
      c = { id: cid, name, email: `${first.join('.')}@contoh.id`, phone: '08' + (1 + (k % 3)) + digits(9), city: city(j), edu: [{ lvl, sch, major: MAJOR[j.dept], yr: String(2026 - yrs - (lvl === 'SMA/SMK' ? 0 : 1)), gpa: lvl === 'SMA/SMK' ? '' : (3 + rnd() * .8).toFixed(2) }], exp, links: j.dept === 'data' ? { li: `linkedin.com/in/${first.join('')}`, pf: `github.com/${first[0]}` } : { li: rnd() > .5 ? `linkedin.com/in/${first.join('')}` : '', pf: '' }, pool: rnd() > .25, since: iso(addD(TODAY, -ago)) };
      CANDS.push(c);
    }
    if (fl === 'dup') { const o = CANDS.find(x => x.id === 'c42'); c.email = o.email; c.phone = o.phone; c.city = o.city; }
    const [stage, at] = st.split('@'), reach = at != null ? +at : STAGES.indexOf(stage);
    const applied = addD(TODAY, -ago), gap = Math.max(1, Math.floor(ago / (reach + 2)));
    const hist = [{ t: iso(applied), st: 'applied', who: c.name }];
    for (let i = 1; i <= reach; i++) hist.push({ t: iso(addD(applied, gap * i)), st: STAGES[i], who: j.rec });
    if (at != null) hist.push({ t: iso(addD(applied, gap * (reach + 1))), st: stage, who: stage === 'withdrawn' ? c.name : j.rec });
    const ans = {}; j.qs.forEach((x, i) => { ans[x.id] = x.type === 'yn' ? (fl === 'ko' && x.ko ? (x.ko === 'yes' ? 'no' : 'yes') : (x.ko || (rnd() > .4 ? 'yes' : 'no'))) : x.type === 'num' ? String(Math.max(x.ko || 0, 1) + Math.floor(rnd() * 4)) : ({ j1: pick(['Hotel chain with 6 outlets, coffee beans and syrups', 'Cloud kitchen group, dairy and packaging']), j4: 'Accurate, Jurnal.id and SAP B1', j7: 'Monthly sales dashboard used by 40 people' })[jid] || 'See CV'; });
    const mid = (j.min + j.max) / 2, exp1 = Math.round(mid * (.85 + rnd() * .3) / 5e5) * 5e5;
    const a = { id: 'a' + (k + 1), no: `APP-2612-${String(++seq).padStart(4, '0')}`, cand: c.id, job: jid, stage, reach, applied: iso(applied), since: hist.at(-1).t, src, ans, exp: { min: exp1, max: exp1 + 1e6, cur: '', notice: pick(NOTICE.slice(1, 4)), reloc: c.city === j.loc ? 'n/a' : 'yes', mode: 'yes' }, notes: [], hist, ko: fl === 'ko', reason: stage === 'rejected' ? 'Other candidates matched the role more closely.' : stage === 'withdrawn' ? (fl === 'declined' ? 'Declined the offer: Accepted another offer' : 'Accepted another offer') : '' };
    if (k % 5 === 1) a.notes.push({ t: iso(addD(applied, 1)), who: j.rec, txt: 'Good fit on paper, check salary expectation early.' });
    APPS.push(a);
    const card = (kind, who, d) => ({ who, t: d, r: Object.fromEntries(COMP[kind].map(x => [x, 3 + Math.floor(rnd() * 3)])), rec: rnd() > .2 ? 'Yes' : 'Strong yes', note: kind === 'user' ? 'Solid on the job basics, asked good questions about our customers.' : 'Clear, motivated, expectations within range.' });
    const pastInt = (kind, i) => { const d = iso(addD(applied, gap * i + Math.min(1, gap - 1))); const who = kind === 'user' ? [j.hm] : [j.rec]; INTS.push({ id: 'i' + iseq++, app: a.id, kind, who, mode: kind === 'user' ? 'On-site' : 'Video call', slots: [], d, tm: '10:00', st: 'done', cards: [card(kind, who[0], d)] }); };
    if (reach > 2) pastInt('hr', 2); if (reach > 3) pastInt('test', 3); if (reach > 4) pastInt('user', 4);
    if (['hr', 'user'].includes(stage) && at == null) {
      const who = stage === 'user' ? [j.hm, j.rec] : [j.rec];
      const base = { id: 'i' + iseq++, app: a.id, kind: stage, who, mode: stage === 'user' ? 'On-site' : 'Video call', slots: [], d: '', tm: '', cards: [] };
      if (fl === 'prop') INTS.push({ ...base, st: 'proposed', slots: slotsAhead.slice(0, 3).map(([d, tm]) => ({ d, tm })) });
      else if (fl === 'nocard') INTS.push({ ...base, st: 'done', d: '2026-12-21', tm: '14:00' });
      else if (fl === 'conf') { const s = slotsAhead[k % 4]; INTS.push({ ...base, st: 'confirmed', d: cid === 'c3' ? '2026-12-29' : s[0], tm: cid === 'c3' ? '10:00' : s[1] }); }
    }
    if (stage === 'offer' || stage === 'hired' || fl === 'declined') {
      const sal = Math.round(mid / 1e5) * 1e5, sent = a.since;
      const o = { id: 'o' + a.id, app: a.id, sal, start: iso(addD(TODAY, 20)), contract: j.type, exp: iso(addD(pd0(sent), 7)), ap: [{ who: j.hm, t: sent }, { who: HR_HEAD, t: sent }], st: 'sent', sent };
      if (cid === 'c4') { o.exp = '2026-12-28'; o.start = '2027-01-11'; }
      if (cid === 'c21') { o.ap = [{ who: j.hm, t: '2026-12-21' }]; o.st = 'draft'; o.sent = ''; }
      if (stage === 'hired') { o.st = 'accepted'; o.start = iso(addD(applied, ago + 14)); }
      if (fl === 'declined') o.st = 'declined';
      if (fl === 'onb') a.onb = { nik: '3174' + digits(12), npwp: '3174' + digits(12), marital: 'K', dep: '1', bpjsk: digits(13), bpjstk: digits(11), bank: 'BCA', acct: digits(10), holder: c.name, ec: { name: 'Rudi Rahman', rel: 'Spouse', phone: '0813' + digits(8) }, files: {}, done: '2026-11-20' };
      OFFERS.push(o);
    }
  });
  function pd0(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
})();
