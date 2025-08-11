const input = document.querySelector("input");
const button = document.querySelector("button");
const ul = document.querySelector("ul");
const select = document.querySelector("select");

const sumbols = () => {
  const text = input.value.trim();
  if (!text) return;

  ul.innerHTML = "";
  const elemets = {};
  [...text].forEach((char) => {
    elemets[char] = (elemets[char] || 0) + 1;
  });

  let keys;

  switch (select.value) {
    case "none":
      keys = [];
      for (const char of text) {
        if (!keys.includes(char)) keys.push(char);
      }
      break;

    case "desc":
      keys = Object.keys(elemets).sort((a, b) => elemets[b] - elemets[a]);
      break;

    case "asc":
      keys = Object.keys(elemets).sort((a, b) => elemets[a] - elemets[b]);
      break;

    case "alpha":
      keys = Object.keys(elemets).sort((a, b) => a.localeCompare(b));
      break;

    default:
      keys = Object.keys(elemets);
  }

  keys.forEach((char) => {
    const count = elemets[char];
    ul.insertAdjacentHTML("beforeend", `<li>"${char}": ${count}</li>`);
  });

  input.value = "";
};

button.addEventListener("click", sumbols);
window.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sumbols();
});
