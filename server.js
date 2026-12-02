const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const { checkLine } = require("./check");

const PRICE = 243;
const DB = "milkshop";
const COLLECTION = "sales";
const PATH = "/sales";
const KEY = "tins";
const ROLL = "247233";

const client = new MongoClient(
  "mongodb://127.0.0.1:27017"
);

function guard(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

async function main() {
  await client.connect();

  const collection = client.db(DB).collection(COLLECTION);

  async function book() {
    const rows = await collection.find({}).toArray();

    let sum = 0;

    for (let i = 0; i < rows.length; i++) {
      sum += rows[i].money;
    }

    return {
      roll: ROLL,
      price: PRICE,
      rows: rows,
      sum: sum
    };
  }

  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get(PATH, guard(async function (req, res) {
    res.json(await book());
  }));

  app.post(PATH, guard(async function (req, res) {
    const body = req.body || {};

    const checked = checkLine(
      body.name,
      body[KEY],
      PRICE,
      KEY
    );

    if (checked.error) {
      res.status(400).json({
        roll: ROLL,
        error: checked.error
      });
      return;
    }

    await collection.insertOne(checked.line);

    res.status(201).json(await book());
  }));

  app.use(function (req, res) {
    res.status(404).json({
      roll: ROLL,
      error: "That path is not on this server."
    });
  });

  app.use(function (err, req, res, next) {
    if (err.type === "entity.parse.failed") {
      res.status(400).json({
        roll: ROLL,
        error: "Send JSON."
      });
      return;
    }

    res.status(500).json({
      roll: ROLL,
      error: "The server could not finish this request."
    });
  });

  app.listen(3000, function () {
    console.log(
      "Listening on http://127.0.0.1:3000/sales"
    );
  });
}

main().catch(function (error) {
  console.error(error);
  process.exit(1);
});