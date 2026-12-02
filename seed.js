const { MongoClient } = require("mongodb");

const PRICE = 243;
const DB = "milkshop";
const COLLECTION = "sales";

async function main() {
  const client = new MongoClient(
    "mongodb://127.0.0.1:27017"
  );

  try {
    await client.connect();

    const collection = client.db(DB).collection(COLLECTION);

    await collection.deleteMany({});

    const morning = [
      { name: "Hina", tins: 2 },
      { name: "Omar", tins: 1 },
      { name: "Sana", tins: 3 }
    ];

    const documents = morning.map(function (row) {
      return {
        name: row.name,
        tins: row.tins,
        money: row.tins * PRICE
      };
    });

    await collection.insertMany(documents);

    console.log("Morning book. Sum 1458");

  } finally {
    await client.close();
  }
}

main().catch(function (error) {
  console.error(error);
  process.exit(1);
});