const cards = [
  {
    id: "1",
    title: "Learn JavaScript",
    description: "Basics of JS for beginners",
    imageUrl: "https://placehold.co/300x200",
    link: "https://javascript.info"
  },
  {
    id: "2",
    title: "UI Design",
    description: "Learn design principles",
    imageUrl: "https://placehold.co/300x200",
    link: "https://www.figma.com"
  },
  {
    id: "3",
    title: "Frontend Project",
    description: "Build your first project",
    imageUrl: "https://placehold.co/300x200",
    link: "https://github.com"
  }
];


const container = document.getElementById("cards-container");

cards.forEach(card => {
  const cardDiv = document.createElement("div");
  cardDiv.classList.add("card");

  const img = document.createElement("img");
  img.src = card.imageUrl;

  const title = document.createElement("h3");
  title.textContent = card.title;

  const desc = document.createElement("p");
  desc.textContent = card.description;

  cardDiv.append(img, title, desc);
  container.appendChild(cardDiv);

  // 👉 Event (клик)
  cardDiv.addEventListener("click", () => {
    console.log("Clicked:", card.title);
    cardDiv.classList.toggle("active");

    if (card.link) {
      window.open(card.link, "_blank");
    }
  });
});


// REDUCE
const totalChars = cards.reduce((sum, card) => {
  return sum + card.title.length;
}, 0);

console.log("Total characters:", totalChars);

// SORT
const sortedCards = [...cards].sort((a, b) =>
  a.title.localeCompare(b.title)
);

console.log("Sorted:", sortedCards);

// FILTER
const filteredCards = cards.filter(card =>
  card.description.includes("project")
);

console.log("Filtered:", filteredCards);

// MAP
const titles = cards.map(card => card.title);

console.log("Titles:", titles);
