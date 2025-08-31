import { MongoClient, Db } from 'mongodb';

const MONGO_URL = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = 'countriesDB';

let client: MongoClient;
let db: Db;

export async function connectToDatabase() {
  if (db) {
    return { client, db };
  }

  try {
    client = new MongoClient(MONGO_URL);
    await client.connect();
    db = client.db(DB_NAME);
    
    console.log('Connected to MongoDB');
    return { client, db };
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    throw error;
  }
}

export async function getCountriesCollection() {
  const { db } = await connectToDatabase();
  return db.collection('countries');
}

export interface Country {
  _id?: string;
  name: string;
  officialName: string;
  cca2: string;
  cca3: string;
  region: string;
  subregion?: string;
  capital?: string;
  population: number;
  languages: string[];
  flag?: string;
  currencies?: { [key: string]: { name: string; symbol: string } };
  timezones?: string[];
  borders?: string[];
  area?: number;
  maps?: {
    googleMaps: string;
    openStreetMaps: string;
  };
}

// static list 
export const CONTINENTS = [
  'Africa',
  'Antarctica', 
  'Asia',
  'Europe',
  'North America',
  'Oceania',
  'South America'
] as const;

export type Continent = typeof CONTINENTS[number];