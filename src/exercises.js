import { products } from "./products";

// ====== Higher-order functions ======
export function hasOutOfStock(items) {
  return products.some((product) => product.inStock == false);
  // return Boolean – true om någon produkt är slut i lager
  // använd some()
}

export function allAffordable(items, max) {
  return items.every((product) => product.price <= max);
  // return Boolean – true om alla produkter har pris <= max
  // använd every()
}

export function findByTag(items, tag) {
  return items.find((product) => {
    return product.tags.includes(tag) | undefined;
  });
  // return Object | undefined – den första produkt som innehåller taggen, annars undefined
  // använd find()
}

export function totalPrice(items) {
  const prices = items.map((product) => product.price);
  return prices.reduce((acc, curr) => acc + curr);
  // return Number – summan av alla product.price
  // använd reduce()
}

export function sortByName(items, direction = "asc") {
  if (direction == "asc") {
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
  } else if (direction == "desc") {
    return [...items].sort((a, b) => b.name.localeCompare(a.name));
  }
  // return Array – NY array av produkter sorterad på name (asc/desc)
  // använd sort() på en kopia
}

// ====== Regex ======
export function extractHashtags(text) {
  return text.match(/#[a-ö]+/gi);
  // return Array – alla hashtags i texten, t.ex. ["#chas", "#frontend"]
  // använd regex för att hitta hashtags
}

export function isValidSwedishZip(code) {
  return /^\d{5}$|^\d{3}\s\d{2}$/.test(code);
  // return Boolean – true om koden är giltigt svenskt postnummer ("12345" eller "123 45")
  // använd regex
}

export function maskEmails(text) {
  return text.replace(/^(.).+(@.+)$/, "$1*****$2");

  // return String – samma text men med maskerade e-postadresser
  // använd regex för att maskera användardelen (t.ex. u***@chas.se)
}

// ====== Rekursion ======
export function deepCountTags(items) {
  if (items.length == 0) {
    return 0;
  }

  const tags = items[0].tags.length;

  const restOfArray = items.slice(1);

  return tags + deepCountTags(restOfArray);

  // return Number – antal taggar totalt, beräknat rekursivt
}

export function factorial(n) {
  if (n == 0) {
    return 1;
  }

  return n * factorial(n - 1);
  // return Number – n! (fakultet av n), beräknat rekursivt
}

export function findByIdRecursive(items, id) {
  // return Object | undefined – produkten med matchande id, annars undefined

  if (items.length == 0) {
    return undefined;
  }
  const restOfArray = items.slice(1);

  if (items[0].id == id) {
    return items[0];
  }

  return findByIdRecursive(restOfArray, id);
  // sök rekursivt
}

// ====== Functional programming ======
export function setInStock(items, id, value) {
  const updatedArr = items.map((product) => {
    if (product.id == id) {
      return { ...product, inStock: value };
    }
    return product;
  });

  return updatedArr;
  // return Array – NY array med produkten uppdaterad (pure function)
}

export function curry(fn) {
  // return Function – curried version av en funktion
  return function (a) {
    return function (b) {
      return fn(a, b);
    };
  };
}

export const priceAtMost = (max) => (item) => item.price <= max;
// return Function – en predikatfunktion som kan användas i filter()

//extra
export function flattenDeep(arr) {
  if (arr.length == 0) {
    return [];
  }

  if (Array.isArray(arr[0])) {
    return [...flattenDeep(arr[0]), ...flattenDeep(arr.slice(1))];
  }

  return [arr[0], ...flattenDeep(arr.slice(1))];
}

console.log(flattenDeep([1, [2, [3, [4, [5]]]]]));

//extra
export function compose(...fns) {
  return (value) => fns.reduceRight((acc, fn) => fn(acc), value);
}
