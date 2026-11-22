async function fetchHTML() {
  const resp = await fetch(new URL("./ItemsGroup.html", import.meta.url));
  return await resp.text();
}

async function fetchData() {
  const resp = await fetch(new URL("../../data.json", import.meta.url));
  return await resp.json();
}

async function organizeHtmlData() {
  const data = await fetchData();
  const htmlString = await fetchHTML();

  const parser = new DOMParser();

  const newHtml = data.map((item, index) => {
    const doc = parser.parseFromString(htmlString, "text/html");

    doc.querySelector(".img-group img").src = item.print;
    doc.querySelector(".text-group h2").innerHTML = item.nome;
    doc.querySelector(".text-group a").href = item.link;
    doc.querySelector(".text-group a").innerHTML = item.nome_link;

    return doc.body.innerHTML;
  });

  return newHtml.toString().replaceAll(",", "");
}

export default class ItemsGroup extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  async connectedCallback() {
    this.shadowRoot.innerHTML =
      (await organizeHtmlData()) +
      `<link rel="stylesheet" href="./components/ItemsGroup/ItemsGroup.css" />
`;
  }
}
