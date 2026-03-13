let container = document.querySelector("#news");

async function getNews(){

let res = await fetch("https://hn.algolia.com/api/v1/search?query=technology");

let data = await res.json();

console.log(data); // same as your screenshot

let articles = data.hits;

articles.forEach((news)=>{

let card = document.createElement("div");
card.classList.add("card");

card.innerHTML = `
<h3>${news.title}</h3>
<p>Author: ${news.author}</p>
<a href="${news.url}" target="_blank">Read More</a>
`;

container.appendChild(card);

});

}

getNews();