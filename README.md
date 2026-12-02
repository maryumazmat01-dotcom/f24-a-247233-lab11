# f24a-247219-lab11 — The milk shop

Roll 247219 → last digit 9 → 9 mod 3 = 0 → **The milk shop**.

- Tin price: 240 + 9 = **249**
- Database `milkshop`, collection `sales`, path `/sales`, count field `tins`
- Money line colour: `steelblue`
- Morning money 1494; after Ali (1 tin) 1743

## Run

    npm install
    node seed.js        # once: Hina 2, Omar 1, Sana 3
    node server.js      # Express on http://127.0.0.1:3000/sales
    npm run client      # page on http://127.0.0.1:5173  (second terminal)

MongoDB must be running on `mongodb://127.0.0.1:27017`.
Do not run `seed.js` again after Ali is added: it wipes the book.
