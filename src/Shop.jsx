import { useEffect, useState } from "react";

const URL = "http://127.0.0.1:3000/sales";

export default function Shop() {
  const [book, setBook] = useState(null);
  const [name, setName] = useState("");
  const [count, setCount] = useState("");
  const [note, setNote] = useState("");

  useEffect(function () {
    fetch(URL)
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        if (data.error) {
          setNote(data.error);
        } else {
          setBook(data);
        }
      })
      .catch(function () {
        setNote("Cannot connect to the server.");
      });
  }, []);

  function addSale() {
    const text = count.trim();

    const tins = /^[0-9]+$/.test(text)
      ? Number(text)
      : text;

    fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        tins: tins
      })
    })
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        if (data.error) {
          setNote(data.error);
          return;
        }

        setBook(data);
        setName("");
        setCount("");
        setNote("Sale added successfully.");
      })
      .catch(function () {
        setNote("Cannot connect to the server.");
      });
  }

  if (book === null) {
    return <h2 className="loading">
      {note || "Loading..."}
    </h2>;
  }

  return (
    <main className="page">
      <section className="shop-card">

        <p className="tag">FRESH MILK • DAILY SALES</p>

        <h1>The Milk Shop</h1>

        <p className="subtitle">
          Sales Management System
        </p>

        <div className="price">
          Price per tin:
          <strong>Rs. {book.price}</strong>
        </div>

        <h2>Sales Record</h2>

        <div className="sales-list">
          {book.rows.map(function (row) {
            return (
              <div className="sale-row" key={row._id}>
                <div>
                  <strong>{row.name}</strong>
                  <small>{row.tins} tins</small>
                </div>

                <strong>Rs. {row.money}</strong>
              </div>
            );
          })}
        </div>

        <div className="money">
          <span>Money</span>
          <strong>Rs. {book.sum}</strong>
        </div>

        <div className="form-area">

          <h2>Add New Sale</h2>

          <label>Name</label>

          <input
            type="text"
            placeholder="Enter customer name"
            value={name}
            onChange={function (e) {
              setName(e.target.value);
            }}
          />

          <label>Tins</label>

          <input
            type="text"
            placeholder="Enter number of tins"
            value={count}
            onChange={function (e) {
              setCount(e.target.value);
            }}
          />

          <button onClick={addSale}>
            Add
          </button>

          <p className="message">{note}</p>

        </div>

        <footer>
          Roll No. 247233
        </footer>

      </section>
    </main>
  );
}