/* Задания на урок:

1) Удалить все рекламные блоки со страницы (правая часть сайта)

2) Изменить жанр фильма, поменять "комедия" на "драма"

3) Изменить задний фон постера с фильмом на изображение "bg.jpg". Оно лежит в папке img.
Реализовать только при помощи JS

4) Список фильмов на странице сформировать на основании данных из этого JS файла.
Отсортировать их по алфавиту 

5) Добавить нумерацию выведенных фильмов */

'use strict';

const advBlocks = document.querySelectorAll('.promo__adv img'),
      promoBackground = document.querySelector('.promo__bg'),
      promoGenre = promoBackground.querySelector('.promo__genre'),
      moviesList = document.querySelector('.promo__interactive-list');

      console.log(promoBackground);



const movieDB = {
    movies: [
        "Логан",
        "Лига справедливости",
        "Ла-ла лэнд",
        "Одержимость",
        "Скотт Пилигрим против..."
    ]
};

advBlocks.forEach(img => {
    img.remove();
})

promoBackground.style.backgroundImage = 'url("../img/bg.jpg")';

promoGenre.textContent = 'ДРАМА';

moviesList.innerHTML = '';

movieDB.movies.sort();

movieDB.movies.forEach((item,i) => {
    moviesList.innerHTML += `<li class="promo__interactive-item">${i+1}. ${item.toUpperCase()}
                            <div class="delete"></div> </li>`;
});



