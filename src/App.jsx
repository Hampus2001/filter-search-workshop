import { useEffect, useState } from "react";
import { products } from "./products";
import {
  hasOutOfStock,
  allAffordable,
  findByTag,
  totalPrice,
  sortByName,
  extractHashtags,
  isValidSwedishZip,
  maskEmails,
  deepCountTags,
  factorial,
  findByIdRecursive,
  setInStock,
  curry,
  priceAtMost,
} from "./exercises";

function App() {
  const [filter, setFilter] = useState("");
  const [onlyStock, setOnlyStock] = useState(false);
  const [sortDir, setSortDir] = useState("asc");
  const [sortPrice, setSortPrice] = useState();
  const [caseInsensitive, setCaseInsensitive] = useState(false);
  const [globalSearch, setGlobalSearch] = useState(false);

  const runTests = () => {
    console.clear();
    console.log("== HOFs ==");
    console.log("hasOutOfStock:", hasOutOfStock(products));
    console.log("allAffordable(500):", allAffordable(products, 500));
    console.log("findByTag('book'):", findByTag(products, "book"));
    console.log("totalPrice:", totalPrice(products));
    console.log(
      "sortByName desc:",
      sortByName(products, "desc").map((p) => p.name)
    );

    console.log("\n== Regex ==");
    console.log(
      "extractHashtags:",
      extractHashtags("Idag #frontend #Chas! #100DaysOfCode")
    );
    console.log(
      "isValidSwedishZip:",
      ["12345", "123 45", "12 345"].map(isValidSwedishZip)
    );
    console.log(
      "maskEmails:",
      maskEmails("Kontakta: user@example.com, test@chas.se")
    );

    console.log("\n== Rekursion ==");
    console.log("deepCountTags:", deepCountTags(products));
    console.log("factorial(5):", factorial(5));
    console.log("findByIdRecursive(3):", findByIdRecursive(products, 3));

    console.log("\n== FP ==");
    console.log(
      "setInStock id=2 true:",
      setInStock(products, 2, true).find((p) => p.id === 2)
    );
    const cheap = products.filter(priceAtMost(200));
    console.log(
      "priceAtMost(200):",
      cheap.map((p) => p.name)
    );
    const add = (a, b) => a + b;
    const cAdd = curry(add);
    console.log("curry(add)(2)(3):", cAdd(2)(3));
  };

  // Steg 7
  // Mini-app: filtrera, sortera, sök med regex
  let regex = null;
  let flags = "";

  if (caseInsensitive) flags += "i";
  if (globalSearch) flags += "g";

  if (filter.trim() !== "") {
    try {
      regex = new RegExp(filter, flags);
    } catch {
      regex = null;
    }
  }

  // TODO:
  // 1. Filtrera produkter med regex
  let filtered = products;

  if (regex) {
    filtered = filtered.filter(
      (p) => regex.test(p.name) || p.tags.some((tag) => regex.test(tag))
    );
  }
  // 2. Filtrera produkter med endast i lager
  if (onlyStock) {
    filtered = filtered.filter((p) => p.inStock == true);
  }

  // 3. Sortera produkter med asc/desc - använd sortByName
  if (sortDir) {
    filtered = sortByName(filtered, sortDir);
  }

  if (sortPrice) {
    filtered = filtered.filter(priceAtMost(sortPrice));
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Avancerad JS</h1>
      <p className="muted">HOFs • Regex • Rekursion • FP</p>

      <section>
        <h2>Övningar</h2>
        <button onClick={runTests}>Kör tester (se konsolen)</button>
      </section>

      <section
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        <h2>Mini-app: Produktlista med filter & sök</h2>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <input
            type="search"
            placeholder="Sök (regex stöds)"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />

          <label>
            <input
              type="checkbox"
              checked={caseInsensitive}
              onChange={() => setCaseInsensitive(!caseInsensitive)}
            />
            Case Insensitive
          </label>

          <label>
            <input
              type="checkbox"
              checked={globalSearch}
              onChange={() => setGlobalSearch(!globalSearch)}
            />
            Global search
          </label>
        </div>
        <select
          value={sortDir}
          onChange={(e) => {
            setSortDir(e.target.value);
          }}
        >
          <option value="asc">Namn ↑</option>
          <option value="desc">Namn ↓</option>
        </select>
        <label>
          <input
            type="checkbox"
            checked={onlyStock}
            onChange={(e) => setOnlyStock(e.target.checked)}
          />
          Endast i lager
        </label>

        <input
          type="number"
          placeholder="price at most"
          onChange={(e) => setSortPrice(e.target.value)}
        />

        <div style={{ display: "grid", gap: ".5rem", marginTop: "1rem" }}>
          {filtered.map((p) => (
            <article
              key={p.id}
              style={{
                border: "1px solid #ddd",
                padding: ".5rem",
                borderRadius: "6px",
              }}
            >
              <h3>{p.name}</h3>
              <p>
                <strong>{p.price} kr</strong>{" "}
                <span>{p.inStock ? "I lager" : "Slut"}</span>
              </p>
              <p style={{ opacity: 0.7 }}>
                {p.tags.map((t) => `#${t}`).join(" ")}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
