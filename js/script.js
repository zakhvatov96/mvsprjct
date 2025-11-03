/* Задания на урок:

1) Удалить все рекламные блоки со страницы (правая часть сайта)

2) Изменить жанр фильма, поменять "комедия" на "драма"

3) Изменить задний фон постера с фильмом на изображение "bg.jpg". Оно лежит в папке img.
Реализовать только при помощи JS

4) Список фильмов на странице сформировать на основании данных из этого JS файла.
Отсортировать их по алфавиту 

5) Добавить нумерацию выведенных фильмов */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const advBlocks = document.querySelectorAll('.promo__adv img'),
      promoBackground = document.querySelector('.promo__bg'),
      promoGenre = promoBackground.querySelector('.promo__genre'),
      moviesList = document.querySelector('.promo__interactive-list'),
      form = document.querySelector('form.add'),
      formInput = form.querySelector('.adding__input'),
      checkbox = document.querySelector('[type="checkbox"]');



      console.log(promoBackground);



const movieDB = {
    movies: [
        'Логан',
        'Лига справедливости',
        'Ла-ла лэнд',
        'Одержимость',
        'Скотт Пилигрим против...'
    ]
};

const deleteAdv = () => {
    advBlocks.forEach(img => {
    img.remove();
});
};

const makeChanges = () => {
    promoBackground.style.backgroundImage = 'url("../img/bg.jpg")';
    promoGenre.textContent = 'ДРАМА';
};



const createList = (data, parent) => {
    parent.innerHTML = '';

    data.movies.sort();

    data.movies.forEach((item,i) => {
        moviesList.innerHTML += `<li class="promo__interactive-item">${i+1}. ${item.length > 21 ? item.slice(0, 21) + '...' : item}
                                <div class="delete"></div> </li>`;
    });

    document.querySelectorAll('.delete').forEach((item,i) => {
    item.addEventListener('click', (e)=>{
         e.target.parentElement.remove();
         data.movies.splice(i, 1);
         createList(data,parent);
    });
    
});   

};


form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formInput.value) {
        if(checkbox.checked) {
            console.log('Added favourite movie');
        }
        movieDB.movies.push(formInput.value);
        createList(movieDB, moviesList);
        formInput.value = ''; 
    }  
});




createList(movieDB, moviesList);
makeChanges();
deleteAdv();


});