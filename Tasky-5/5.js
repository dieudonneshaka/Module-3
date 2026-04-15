const picArray = [
  {
    title: "Nature 1",
    mediumImage: "image1.jpg",
    caption: "Beautiful scenery 1",
    description: "Description of nature image 1"
  },
  {
    title: "Nature 2",
    mediumImage: "image2.jpg",
    caption: "Beautiful scenery 2",
    description: "Description of nature image 2"
  },
  {
    title: "Nature 3",
    mediumImage: "image3.jpg",
    caption: "Beautiful scenery 3",
    description: "Description of nature image 3"
  }
];

const target = document.getElementById("target");

for (let i = 0; i < picArray.length; i++) {
  const article = document.createElement("article");
  article.classList.add("card");

  const h2 = document.createElement("h2");
  h2.textContent = picArray[i].title;

  const figure = document.createElement("figure");

  const img = document.createElement("img");
  img.src = picArray[i].mediumImage;
  img.alt = picArray[i].title;

  const figcaption = document.createElement("figcaption");
  figcaption.textContent = picArray[i].caption;

  const p = document.createElement("p");
  p.textContent = picArray[i].description;

  figure.appendChild(img);
  figure.appendChild(figcaption);

  article.appendChild(h2);
  article.appendChild(figure);
  article.appendChild(p);

  target.appendChild(article);
}