const title = document.getElementById("title");
const genre = document.getElementById("genre");
const stars = document.getElementById("stars");

const addbtn = document.getElementById("add-btn");

const allbtn = document.getElementById("all-btn");
const action = document.getElementById("action");
const detective = document.getElementById("detective");
const fantasy = document.getElementById("fantasy");

const kol = document.getElementById("kol");
const rating = document.getElementById("rating");
const bestfilm = document.getElementById("bestfilm");

const list = document.getElementById("list");

let films = []

function update(mass) {
    list.innerHTML = mass.map(item => `<li><span>${item.title} - ${item.genre} - ${item.stars} звёзд</span> <button onClick="DeliteItem(${item.id})">Удалить</button></li>`).join("")
    kol.innerText = `Количество фильмов: ${mass.length}`
    if (mass.length === 0) {
        rating.innerText = "Средний рейтинг фильмов: 0"
        bestfilm.innerText = "Лучший фильм: нет"
    } else {
        rating.innerText = `Средний рейтинг фильмов: ${Math.round(mass.reduce((acc, item) => acc + Number(item.stars), 0)/mass.length * 10) /10}`
        let bestie = mass.reduce((acc, film) => {
            if (Number(film.stars) > Number(acc.stars)) {
                return film
            }
            return acc
        }, mass[0])
        bestfilm.innerText = `Лучший фильм: ${bestie.title} с оценкой ${bestie.stars}`
    }
}    

function DeliteItem(index) {
    films = films.filter(item => item.id !== index)
    update(films)
}

addbtn.addEventListener("click", () => {
    let nazv = title.value;
    let zhanr = genre.value;
    let ocenka = stars.value;
    if ((nazv !== "") && (zhanr !== "") && (ocenka !== "")) {
        films.push({id: Date.now(), title: nazv, genre: zhanr, stars: ocenka});
    }
    title.value = ""; genre.value = ""; stars.value = "";
    update(films)
})

allbtn.addEventListener("click", () => {
    update(films)
})

action.addEventListener("click", () => {
    let actionMovies = films.filter(item => item.genre.toLowerCase() === "боевик")
    update(actionMovies)
})

detective.addEventListener("click", () => {
    let detectiveMovies = films.filter(item => item.genre.toLowerCase() === "детектив")
    update(detectiveMovies)
})

fantasy.addEventListener("click", () => {
    let fantasyMovies = films.filter(item => item.genre.toLowerCase() === "фантастика")
    update(fantasyMovies)
})