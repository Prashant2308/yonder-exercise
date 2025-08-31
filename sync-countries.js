import { MongoClient } from "mongodb";

const MONGO_URL = "mongodb://localhost:27017";
const DB_NAME = "countriesDB";

async function seed() {
  const client = new MongoClient(MONGO_URL);
  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const collection = db.collection("countries");

    const res = await fetch("https://restcountries.com/v3.1/independent");
    const data = await res.json();
    const docs = data.map((c) => ({
      name: c.name.common,
      officialName: c.name.official,
      cca2: c.cca2,
      cca3: c.cca3,
      region: c.region,      
      subregion: c.subregion,
      capital: c.capital ? c.capital[0] : null,
      population: c.population,
      languages: c.languages ? Object.values(c.languages) : [],
      flag: c.flags ? c.flags.png : null,
      currencies: c.currencies || {},
      timezones: c.timezones || [],
      area: c.area || null,
      borders: c.borders || [],
      maps: {
        googleMaps: c.maps?.googleMaps || null,
        openStreetMaps: c.maps?.openStreetMaps || null
      }
    }));

    for (const doc of docs) {
      await collection.updateOne(
        { cca3: doc.cca3 },
        { $set: doc },
        { upsert: true }
      );
    }

    console.log("Sync complete!");
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
  }
}

seed();
