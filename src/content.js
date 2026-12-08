// Teks dan gambar diambil dari robust-chemical.com. Deskripsi produk diringkas.
export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`

export const contact = {
  office: 'Graha Robust, Jl. Bintaro Permai No.3, Bintaro, Pesanggrahan, Jakarta Selatan 12330',
  factory: 'Jl. Kav. DPR Serua No.15, Serua, Bojongsari, Depok, Jawa Barat 16517',
  email: 'sales@robust-chemical.com',
  phone: '(021) 7354-878',
  whatsapp: [
    { label: '+62 813-8571-9345', number: '6281385719345' },
    { label: '+62 813-8197-6350', number: '6281381976350' },
  ],
  brochure: 'https://robust-chemical.com/wp-content/uploads/2025/07/BROSUR-ROBUST-MULTI-EKA-2025.pdf',
  inaproc: 'https://katalog.inaproc.id/robust-multilab-solusindo/',
}

// fit: 'cut' = foto tanpa latar, 'white' = berlatar putih, 'photo' = foto ruangan
export const products = [
  {
    name: 'Fume Hood', fit: 'cut', images: ['FHP-Cover.png', 'FHPP.png', 'FHS.png', 'FHD.png', 'Fume-Hood-Walk-In.jpg'],
    text: 'Designed to SEFA-1 2006, BS 7258 and EN 14175.',
    specs: ['Face velocity 0.4 – 0.6 m/s', 'Average noise level below 82 dB', 'Lighting above 300 lm'],
  },
  {
    name: 'Laboratory Bench', fit: 'photo', images: ['Laboratory-Bench-Steel-2-768x515.jpg', 'Laboratory-Bench-Steel-1-768x515.jpg', 'Laboratory-Bench-Steel-4-768x515.jpg', 'Laboratory-Bench-Steel-3-768x515.jpg', 'Laboratory-Bench-Wooden-4-768x515.jpg', 'Laboratory-Bench-Wooden-1-768x515.jpg'],
    text: 'Steel or wooden casework for daily laboratory work.',
    specs: ['1.2 mm cold-rolled or galvanized steel', 'Chemical-resistant epoxy powder coating'],
  },
  {
    name: 'Bio Safety Cabinet', fit: 'cut', images: ['Bio-Safety-Cabinet.png'],
    text: 'Made in Indonesia with Australian standards and technology.',
    specs: ['AS 2243.8 compliance', 'NSF/ANSI Annex F certification', 'Suitable for clean rooms'],
  },
  {
    name: 'Chemical Storage', fit: 'cut', images: ['Chemical-Storage-Ductless-Flammable.png', 'Chemical-Storage-Ductless-Corrosive.png', 'Chemical-Storage-Flammable-and-Corrosive.png', 'chemicals-storage-polypropylene.png', 'jas-lab-cabinet.png'],
    text: 'Cabinets for flammable and corrosive chemicals.',
    specs: ['Capacity 45 – 340 L', 'Ducted and ductless types', 'Polypropylene option'],
  },
  {
    name: 'Gas Distribution System', fit: 'cut', images: ['Gas-Line.png', 'Laboratory-Gas-Line-System-Cover-768x512.jpg', 'Laboratory-Gas-Line-System-2-768x512.jpg'],
    text: 'From the gas source to the point of use.',
    specs: ['Supply: dewars, cylinders, generators', 'Piping distribution', 'Terminal point control'],
  },
  {
    name: 'Scrubber', fit: 'cut', images: ['Direct-Mounted-Scrubber.png', 'Big-Scrubber.png', 'Ultimate-Scrubber.png'],
    text: 'Wet scrubbers with alkali liquid for fume hood exhaust.',
    specs: ['8 mm PP / PVC sheet', '50 L water tank (direct mounted)', '80 mm polypropylene scrubber pad'],
  },
  {
    name: 'Balance Table', fit: 'cut', images: ['Balance-Table-2-Pad-768x768.png', 'Balance-Table-1-Pad-768x768.png'],
    text: 'Anti-vibration table for analytical balances.',
    specs: ['1 pad 750 × 750 × 850 mm', '2 pad 1500 × 750 × 850 mm', '100 mm granite worktop'],
  },
  {
    name: 'Laminar Air Flow', fit: 'white', images: ['Flow-Diagram-Laminar-Air-Flow.png'],
    text: 'Vertical or horizontal clean bench, made in Indonesia.',
    specs: ['ISO 14001:2015 tested', 'US Standard Class 10'],
  },
  {
    name: 'Arm Hood', fit: 'white', images: ['Cover-1-scaled.jpg'],
    text: 'Flexible local fume extraction, bench or ceiling mounted.',
    specs: ['Aluminium 50 / 75 / 100 mm', 'Polypropylene 63 / 75 / 100 mm', 'Antistatic type for ESD and EX'],
  },
  {
    name: 'Hood Chamber', fit: 'cut', images: ['Hood-Chamber-Cover.png', 'Hood-Chamber-Small-768x703.png'],
    text: 'Stainless extraction hood resistant to heat, acid and alkali.',
    specs: ['SS 304, 1.2 mm hairline', 'Polypropylene chemical-resistant blower'],
  },
  {
    name: 'Eye Wash & Emergency Shower', fit: 'white', images: ['Emergency-Shower-768x768.jpg', 'Double-Outlet-Eye-Wash-768x768.jpg', 'Cover-1.jpg'],
    text: 'Safety utility for first response to chemical splashes.',
    specs: ['Minimum water pressure 2 bar', 'Eye wash 12 – 18 L/min', 'Shower 120 – 180 L/min'],
  },
  {
    name: 'Pass Box', fit: 'white', images: ['Pass-Box-768x768.jpg'],
    text: 'Transfer chamber with interlock system (PB-60).',
    specs: ['Stainless steel 316 / 304', '600 × 400 × 500 mm'],
  },
  {
    name: 'Laboratory Stool', fit: 'white', images: ['Laboratory-Stool-2-768x768.jpg', 'Cover-Laboratory-Stool-768x946.jpg'],
    text: 'Height-adjustable polyurethane seat.',
    specs: ['Seat 340 / 400 mm', 'Height 590 – 810 mm', 'SS 304 structure'],
  },
  {
    name: 'Portacamp Laboratory', fit: 'photo', images: ['portacamp-Cover-768x409.jpg'],
    text: 'A laboratory inside a container, ready to move.',
    specs: ['20 or 40 feet', 'Knock-down or fixed system', 'Custom sizes on request'],
  },
]

export const projects = [
  { name: 'Educational Laboratory', image: 'Educational-Laboratories-Cover-768x512.jpg' },
  { name: 'Environmental Laboratory', image: 'Environmental-Laboratories-Cover-768x512.jpg' },
  { name: 'Food & Beverage Laboratory', image: 'Food-Beverage-Laboratories-Cover-768x512.jpg' },
  { name: 'Solar Cell', image: 'Surya-Cell-768x384.png' },
]

export const services = [
  { name: 'Planning', text: 'We study your process and design the laboratory around it.' },
  { name: 'Procurement', text: 'Furniture and equipment, produced and sourced to specification.' },
  { name: 'Installation', text: 'Built and installed on site by our team.' },
  { name: 'Maintenance', text: 'Support that keeps the lab safe and working long term.' },
]

export const clients = ['pertamina', 'Unilever', 'Univ.-Indonesia', 'Univ-Gadjah-Mada', 'Chandra-Asri', 'Pusri', 'SIG', 'Sucofindo', 'Konimex', 'Otsuka', 'Ecolab', 'Organo', 'Propan', 'Sari-Roti', 'British-School-Jakarta', 'Mersi', 'Lapi', 'Unilab', 'Linisindo']
