import { PREP_TIME } from './js/menu';
const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

function makeOrder(delay, shouldResolve) {
    //повертає проміс
    const promise = new Promise((resolve, reject) => {
        const timerId = setTimeout(() => {
            if (shouldResolve === true) {
                resolve(delay);
            } else {
                reject(delay)
            }
        }, delay)
    })
    return promise;
}

function addOrderRow(beverage) {
    //create li
    const element = document.createElement('li');
    //add class
    element.classList.add('row-pending');
    //add text
    element.textContent = `⏳ ${beverage} · у роботі...`;
    //add li to ul
    orderLog.insertAdjacentElement('beforeend', element);
    return element;
}

form.addEventListener('submit', submitHandler);
function submitHandler(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const drink = formData.get('drink');
    const state = formData.get('state');
    
    const row = addOrderRow(drink);
    makeOrder(PREP_TIME[drink], state === 'fulfilled')
        .then((delay) => {
            row.classList.replace('row-pending', 'row-ok');
            row.textContent = `✅ ${drink} · готове · ${delay} ms`;
        })
        .catch((delay) => {
        row.classList.replace('row-pending', 'row-err');
        row.textContent = `❌ ${drink} · скасовано · ${delay} ms`;
        })
        .finally(() => {
        row.textContent += ` · ${new Date().toLocaleTimeString('uk-UA')}`;
        });
    
}



