import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const nifty50Stocks = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', sector: 'Oil & Gas' },
  { symbol: 'TCS', name: 'Tata Consultancy Services', sector: 'IT' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', sector: 'Banking' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', sector: 'Banking' },
  { symbol: 'INFY', name: 'Infosys', sector: 'IT' },
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever', sector: 'FMCG' },
  { symbol: 'SBIN', name: 'State Bank of India', sector: 'Banking' },
  { symbol: 'ITC', name: 'ITC Limited', sector: 'FMCG' },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel', sector: 'Telecom' },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance', sector: 'Financial Services' },
  { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank', sector: 'Banking' },
  { symbol: 'LT', name: 'Larsen & Toubro', sector: 'Infrastructure' },
  { symbol: 'HCLTECH', name: 'HCL Technologies', sector: 'IT' },
  { symbol: 'ASIANPAINT', name: 'Asian Paints', sector: 'Consumer Goods' },
  { symbol: 'MARUTI', name: 'Maruti Suzuki', sector: 'Automobile' },
  { symbol: 'AXISBANK', name: 'Axis Bank', sector: 'Banking' },
  { symbol: 'SUNPHARMA', name: 'Sun Pharma', sector: 'Pharmaceuticals' },
  { symbol: 'TITAN', name: 'Titan Company', sector: 'Consumer Goods' },
  { symbol: 'ULTRACEMCO', name: 'UltraTech Cement', sector: 'Cement' },
  { symbol: 'NESTLEIND', name: 'Nestle India', sector: 'FMCG' },
  { symbol: 'WIPRO', name: 'Wipro', sector: 'IT' },
  { symbol: 'POWERGRID', name: 'Power Grid Corp', sector: 'Energy' },
  { symbol: 'ONGC', name: 'Oil and Natural Gas Corp', sector: 'Oil & Gas' },
  { symbol: 'ADANIGREEN', name: 'Adani Green Energy', sector: 'Energy' },
  { symbol: 'ADANIPORTS', name: 'Adani Ports', sector: 'Infrastructure' },
  { symbol: 'HDFCLIFE', name: 'HDFC Life Insurance', sector: 'Insurance' },
  { symbol: 'TATASTEEL', name: 'Tata Steel', sector: 'Metals' },
  { symbol: 'COALINDIA', name: 'Coal India', sector: 'Mining' },
  { symbol: 'BRITANNIA', name: 'Britannia Industries', sector: 'FMCG' },
  { symbol: 'TECHM', name: 'Tech Mahindra', sector: 'IT' },
  { symbol: 'GRASIM', name: 'Grasim Industries', sector: 'Textiles' },
  { symbol: 'BAJAJFINSV', name: 'Bajaj Finserv', sector: 'Financial Services' },
  { symbol: 'CIPLA', name: 'Cipla', sector: 'Pharmaceuticals' },
  { symbol: 'NTPC', name: 'NTPC Limited', sector: 'Energy' },
  { symbol: 'INDUSINDBK', name: 'IndusInd Bank', sector: 'Banking' },
  { symbol: 'SBILIFE', name: 'SBI Life Insurance', sector: 'Insurance' },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', sector: 'Automobile' },
  { symbol: 'BPCL', name: 'Bharat Petroleum', sector: 'Oil & Gas' },
  { symbol: 'DIVISLAB', name: "Divi's Laboratories", sector: 'Pharmaceuticals' },
  { symbol: 'JSWSTEEL', name: 'JSW Steel', sector: 'Metals' },
  { symbol: 'EICHERMOT', name: 'Eicher Motors', sector: 'Automobile' },
  { symbol: 'DRREDDY', name: "Dr Reddy's Laboratories", sector: 'Pharmaceuticals' },
  { symbol: 'HINDALCO', name: 'Hindalco Industries', sector: 'Metals' },
  { symbol: 'UPL', name: 'UPL Limited', sector: 'Chemicals' },
  { symbol: 'HEROMOTOCO', name: 'Hero MotoCorp', sector: 'Automobile' },
  { symbol: 'TATACONSUM', name: 'Tata Consumer Products', sector: 'FMCG' },
  { symbol: 'M&M', name: 'Mahindra & Mahindra', sector: 'Automobile' },
  { symbol: 'APOLLOHOSP', name: 'Apollo Hospitals', sector: 'Healthcare' },
  { symbol: 'ADANIENT', name: 'Adani Enterprises', sector: 'Conglomerate' },
  { symbol: 'BAJAJ-AUTO', name: 'Bajaj Auto', sector: 'Automobile' },
];

async function main() {
  console.log('🌱 Seeding NIFTY 50 stocks...');
  for (const stock of nifty50Stocks) {
    await prisma.stock.upsert({
      where: { symbol: stock.symbol },
      update: {},
      create: stock,
    });
  }
  console.log('✅ NIFTY 50 Stocks Seeded Successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
