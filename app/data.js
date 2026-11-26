// data.js — every figure shown on Japan by the Numbers, with the official
// source and reference year it came from. All values were compiled from the
// published releases named in each `source` field and are baked into the site
// at build time: the site itself never fetches anything.
//
// Conventions: population counts are persons unless a unit says otherwise;
// "k" in a note means thousands as published by the Statistics Bureau.

export const COUNTRY = {
  name: 'Japan',
  capital: 'Tokyo',
  landAreaKm2: 377975,
  landAreaSource: 'Geospatial Information Authority of Japan, 2024',
  prefectures: 47,
  islandsNote: '14,125 islands counted in the Geospatial Information Authority of Japan digital recount, 2023',
};

export const HEADLINE = [
  {
    label: 'Total population',
    value: '123.80 million',
    detail: 'Down 550,000 (−0.44%) on the year — a 14th straight annual fall.',
    source: 'Statistics Bureau, Population Estimates, 1 Oct 2024',
  },
  {
    label: 'Aged 65 and over',
    value: '29.3%',
    detail: '36.24 million people — the highest share among large economies.',
    source: 'Statistics Bureau, Population Estimates, 1 Oct 2024',
  },
  {
    label: 'Births',
    value: '686,061',
    detail: 'Below 700,000 for the first time since records began in 1899.',
    source: 'Ministry of Health, Labour and Welfare, Vital Statistics 2024',
  },
  {
    label: 'Total fertility rate',
    value: '1.15',
    detail: 'A record low, down from 1.20 in 2023 and 1.57 in 1989.',
    source: 'Ministry of Health, Labour and Welfare, Vital Statistics 2024',
  },
  {
    label: 'Nominal GDP',
    value: '¥609.3 trillion',
    detail: 'Above ¥600 trillion for the first time on record.',
    source: 'Cabinet Office, National Accounts, calendar 2024',
  },
  {
    label: 'Unemployment rate',
    value: '2.5%',
    detail: 'Annual average; the labour force was 69.6 million people.',
    source: 'Statistics Bureau, Labour Force Survey, 2024 average',
  },
];

// Total population at each census (millions) plus the 2024 estimate.
export const POPULATION_TREND = {
  source: 'Statistics Bureau, Population Census 1970–2020; Population Estimates, 1 Oct 2024',
  unit: 'million people',
  points: [
    { year: 1970, value: 104.67 },
    { year: 1980, value: 117.06 },
    { year: 1990, value: 123.61 },
    { year: 2000, value: 126.93 },
    { year: 2005, value: 127.77 },
    { year: 2010, value: 128.06 },
    { year: 2015, value: 127.09 },
    { year: 2020, value: 126.15 },
    { year: 2024, value: 123.80 },
  ],
};

// Age structure on 1 October 2024 (thousands of people).
export const AGE_STRUCTURE = {
  source: 'Statistics Bureau, Population Estimates, 1 Oct 2024',
  groups: [
    { label: 'Aged 0–14', value: 13830, share: 11.2 },
    { label: 'Aged 15–64', value: 73728, share: 59.6 },
    { label: 'Aged 65 and over', value: 36243, share: 29.3 },
  ],
  note: 'People aged 75 and over alone numbered 20.78 million (16.8%). Japanese nationals numbered 120.30 million, down a record 898,000 in a year.',
};

// Share of the population aged 65 and over (percent).
export const AGEING_TREND = {
  source: 'Statistics Bureau, Population Census and Population Estimates',
  unit: '% aged 65+',
  points: [
    { year: 1970, value: 7.1 },
    { year: 1990, value: 12.0 },
    { year: 2000, value: 17.3 },
    { year: 2010, value: 23.0 },
    { year: 2020, value: 28.6 },
    { year: 2024, value: 29.3 },
  ],
};

// Births to Japanese nationals in Japan, per year.
export const BIRTHS_TREND = {
  source: 'Ministry of Health, Labour and Welfare, Vital Statistics',
  unit: 'births per year',
  points: [
    { year: 1970, value: 1934239 },
    { year: 1980, value: 1576889 },
    { year: 1990, value: 1221585 },
    { year: 2000, value: 1190547 },
    { year: 2010, value: 1071304 },
    { year: 2015, value: 1005677 },
    { year: 2020, value: 840835 },
    { year: 2024, value: 686061 },
  ],
};

export const VITAL_2024 = [
  { label: 'Births', value: '686,061', source: 'MHLW, Vital Statistics 2024' },
  { label: 'Deaths', value: '1,605,298', source: 'MHLW, Vital Statistics 2024' },
  { label: 'Natural change', value: '−919,237', source: 'MHLW, Vital Statistics 2024' },
  { label: 'Marriages', value: '485,063', source: 'MHLW, Vital Statistics 2024' },
  { label: 'Fertility rate, Tokyo (lowest)', value: '0.96', source: 'MHLW, Vital Statistics 2024' },
  { label: 'Fertility rate, Okinawa (highest)', value: '1.54', source: 'MHLW, Vital Statistics 2024' },
];

export const PROJECTION = {
  text: 'On the medium-fertility, medium-mortality projection, the population falls to about 104.7 million in 2050 and about 87 million in 2070, when people aged 65 and over would make up 38.7% of the total.',
  source: 'National Institute of Population and Social Security Research, Population Projections for Japan, 2023',
};

// Most populous prefectures, 1 October 2024 estimates (millions, rounded).
export const TOP_PREFECTURES = {
  source: 'Statistics Bureau, Population Estimates, 1 Oct 2024 (values rounded to 0.1 million)',
  unit: 'million people',
  rows: [
    { label: 'Tokyo', value: 14.2 },
    { label: 'Kanagawa', value: 9.2 },
    { label: 'Osaka', value: 8.8 },
    { label: 'Aichi', value: 7.5 },
    { label: 'Saitama', value: 7.3 },
    { label: 'Chiba', value: 6.3 },
    { label: 'Hyogo', value: 5.4 },
    { label: 'Fukuoka', value: 5.1 },
  ],
  note: 'Tokyo held 11.5% of the national population and was the fastest-growing prefecture (+0.66% in the year to Oct 2024). The least populous prefecture, Tottori, had about 0.53 million people.',
};

export const HOUSEHOLDS = [
  { label: 'Households (2020 census)', value: '55.71 million', source: 'Statistics Bureau, Population Census 2020' },
  { label: 'One-person households', value: '38.1% of households', source: 'Statistics Bureau, Population Census 2020' },
  { label: 'Vacant dwellings', value: '9.0 million (13.8% of homes)', source: 'Statistics Bureau, Housing and Land Survey 2023' },
];

export const ECONOMY = [
  {
    label: 'Nominal GDP',
    value: '¥609.3 trillion',
    detail: 'Calendar 2024; the first year above ¥600 trillion.',
    source: 'Cabinet Office, National Accounts 2024',
  },
  {
    label: 'Consumer prices',
    value: '+2.7%',
    detail: 'All-items CPI, annual average change on the year before.',
    source: 'Statistics Bureau, Consumer Price Index 2024',
  },
  {
    label: 'Exports of goods',
    value: '¥107.1 trillion',
    detail: 'Customs-basis exports, up 6.2% on the year.',
    source: 'Ministry of Finance, Trade Statistics 2024',
  },
  {
    label: 'Imports of goods',
    value: '¥112.4 trillion',
    detail: 'Customs-basis imports; the trade deficit was ¥5.3 trillion.',
    source: 'Ministry of Finance, Trade Statistics 2024',
  },
  {
    label: 'Government debt',
    value: '≈237% of GDP',
    detail: 'General government gross debt, among the highest in the IMF tables.',
    source: 'IMF, World Economic Outlook 2024',
  },
  {
    label: 'Visitors to Japan',
    value: '36.87 million',
    detail: 'A record year for international arrivals.',
    source: 'Japan National Tourism Organization, 2024',
  },
];

// Unemployment rate, annual average (percent).
export const UNEMPLOYMENT_TREND = {
  source: 'Statistics Bureau, Labour Force Survey, annual averages',
  unit: '% unemployed',
  points: [
    { year: 2010, value: 5.1 },
    { year: 2015, value: 3.4 },
    { year: 2019, value: 2.4 },
    { year: 2020, value: 2.8 },
    { year: 2022, value: 2.6 },
    { year: 2024, value: 2.5 },
  ],
};

export const SOCIETY = [
  {
    label: 'Life expectancy — men',
    value: '81.09 years',
    detail: 'For a boy born in 2023.',
    source: 'MHLW, Abridged Life Tables 2023',
  },
  {
    label: 'Life expectancy — women',
    value: '87.14 years',
    detail: 'For a girl born in 2023 — among the longest in the world.',
    source: 'MHLW, Abridged Life Tables 2023',
  },
  {
    label: 'Going on to university',
    value: '59.1%',
    detail: 'Share of the age group advancing to university in 2024.',
    source: 'Ministry of Education, School Basic Survey 2024',
  },
  {
    label: 'Food self-sufficiency',
    value: '38%',
    detail: 'On a calorie basis, fiscal 2023.',
    source: 'Ministry of Agriculture, Forestry and Fisheries, FY2023',
  },
  {
    label: 'Forest cover',
    value: '67%',
    detail: 'Two thirds of the land area is forest — high for a large economy.',
    source: 'Forestry Agency, forest area statistics',
  },
  {
    label: 'Employed people',
    value: '67.8 million',
    detail: 'Annual average employment across all industries.',
    source: 'Statistics Bureau, Labour Force Survey 2024',
  },
];

// The offices behind the numbers, for the Sources page.
export const SOURCE_OFFICES = [
  {
    name: 'Statistics Bureau, Ministry of Internal Affairs and Communications',
    covers: 'Population Census, monthly Population Estimates, Labour Force Survey, Consumer Price Index, Housing and Land Survey.',
  },
  {
    name: 'Ministry of Health, Labour and Welfare (MHLW)',
    covers: 'Vital Statistics (births, deaths, marriages, fertility), abridged life tables, employment insurance and pension statistics.',
  },
  {
    name: 'Cabinet Office',
    covers: 'National Accounts (GDP and its components), consumer confidence and social indicators.',
  },
  {
    name: 'Ministry of Finance',
    covers: 'Trade Statistics of Japan (customs-basis exports and imports) and government debt.',
  },
  {
    name: 'National Institute of Population and Social Security Research',
    covers: 'The official population projections used by government, revised after each census.',
  },
  {
    name: 'Geospatial Information Authority of Japan',
    covers: 'Land area of Japan and the official count of islands.',
  },
];
