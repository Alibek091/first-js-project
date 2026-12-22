/* // Задание 1: Знакомство
// 1. Создаём переменные
let firstName = "Алибек";
let lastName = "Кайрбеков";
let age = 30;
let city = "Астана";

// 2. Интерполяция строк
console.log(`Меня зовут ${firstName} ${lastName}, и мне ${age} лет`);

// 3. Конкатенация через +
console.log("Я родом из города " + city); */

/* // Задание 2: Пароль и доступ

// 1. Создаём переменную password
let password = "11112222";

// 2. Проверяем, пустой пароль или нет,
// используя преобразование к логическому типу
let hasAccess = Boolean(password);

// 3. Выводим обе переменные в консоль
console.log("Пароль:", password);
console.log("Доступ:", hasAccess); */

/* // Задание 3: Преобразование типов

// 1. Преобразуем boolean в string
let isMember = false;

let memberString = isMember.toString();

console.log("Значение:", memberString);
console.log("Тип данных:", typeof memberString);

// 2. Преобразуем число в boolean
let cartItems = 0;

let hasItems = Boolean(cartItems);

console.log("Есть товары в корзине:", hasItems);

// Объяснение:
// Значение получилось false, потому что число 0
// при преобразовании в логический тип становится false.
// Ненулевые числа преобразуются в true.

// 3. Округляем число до одного знака после запятой
let averageScore = 89.75695;

averageScore = averageScore.toFixed(1);

console.log("Округлённое значение:", averageScore);
console.log("Тип данных:", typeof averageScore);

// 4. Преобразуем строку обратно в number
averageScore = Number(averageScore);

console.log("Значение после преобразования:", averageScore);
console.log("Тип данных:", typeof averageScore); */

/* // Задание 4: Методы строк

// 1. Создаём строку с пробелами в начале и конце
let greetingMessage = "      Приветствуем вас в мире программирования!        ";

console.log("Исходная строка:", greetingMessage);

// 2. Удаляем пробелы в начале и конце строки
greetingMessage = greetingMessage.trim();

console.log("После удаления пробелов:", greetingMessage);

// 3. Преобразуем строку в верхний регистр
greetingMessage = greetingMessage.toUpperCase();

console.log("В верхнем регистре:", greetingMessage);

// 4. Проверяем наличие слова в верхнем регистре
console.log(
"Содержит ПРОГРАММИРОВАНИЯ:",
greetingMessage.includes("ПРОГРАММИРОВАНИЯ")
);

// 5. Проверяем наличие слова в нижнем регистре
console.log(
"Содержит программирования:",
greetingMessage.includes("программирования")
); */

/* // Задание 5: Мини-калькулятор и операторы

// 1. Запрашиваем у пользователя два числа
let num1 = Number(prompt("Введите первое число:"));
let num2 = Number(prompt("Введите второе число:"));

// 2. Выводим результаты арифметических операций

console.log(`${num1} + ${num2} = ${num1 + num2}`);
console.log(`${num1} - ${num2} = ${num1 - num2}`);
console.log(`${num1} * ${num2} = ${num1 * num2}`);
console.log(`${num1} / ${num2} = ${num1 / num2}`);
console.log(`${num1} % ${num2} = ${num1 % num2}`);
console.log(`${num1} ** ${num2} = ${num1 ** num2}`); */

/* // Задание 6: Проверка возраста

const ageInput = prompt("Сколько Вам лет?");

if (ageInput === null || ageInput.trim() === "") {
    alert("Пожалуйста, введите свой возраст.");
} else if (isNaN(Number(ageInput))) {
    alert("Ошибка! Введите возраст в числовом формате.");
} else if (Number(ageInput) < 18) {
    alert("Доступ ограничен. Вам должно быть 18 лет или больше.");
} else {
    alert("Добро пожаловать! Доступ разрешён.");
} */

/* // Задание 7: Угадай число
const secretNumber = 7;

const userNumber = Number(prompt("Угадайте число от 1 до 10:"));

if (isNaN(userNumber) || userNumber < 1 || userNumber > 10) {
    alert("Ошибка! Введите число от 1 до 10.");
} else if (userNumber === secretNumber) {
    alert("Поздравляем! Вы угадали число!");
} else if (userNumber > secretNumber) {
    alert("Слишком большое число!");
    
    if (confirm("Хотите узнать загаданное число?")) {
        alert("Загаданное число: " + secretNumber);
    } else {
        alert("До свидания! Попробуйте ещё раз.");
    }

} else {
    alert("Слишком маленькое число!");

    if (confirm("Хотите узнать загаданное число?")) {
        alert("Загаданное число: " + secretNumber);
    } else {
        alert("До свидания! Попробуйте ещё раз.");
    }
} */

/* // Задание 8: Карточка товара

// 1. Создаём объект товара
const product = {
    title: "Колонки",
    price: 27000,
    inStock: true
};

// 2. Выводим название через точечную нотацию,
// цену через квадратные скобки
console.log(product.title);
console.log(product["price"]);

// 3. Получаем значение свойства через переменную key
const key = "inStock";
console.log(product[key]);

// 4. Добавляем скидку
product.discount = 10;

// 5. Удаляем свойство inStock
delete product.inStock;

// Выводим весь объект
console.log(product);

// 6. Деструктуризация объекта
const { title, price, discount } = product;

// Считаем цену со скидкой
const discountPrice = price - (price * discount / 100);

// Выводим результат
console.log(`${title}: ${price} ₸, со скидкой ${discount}% — ${discountPrice} ₸`); */


/* //Задание 9: Заказ с доставкой
// 1. Создаём объект заказа
const order = {
    id: 1024,
    status: "создан",

    customer: {
        name: "Айгерим",
        phone: "+7 700 123 45 67"
    },

    delivery: {
        address: {
            city: "Астана",
            street: "ул. Абая"
        }
    }
};

// 2. Выводим имя клиента и город доставки
console.log(order.customer.name);
console.log(order.delivery.address.city);

// 3. Изменяем статус заказа
order.status = "доставлен";

// Добавляем номер квартиры
order.delivery.address.apartment = 12;

// 4. Деструктуризация объекта customer
const { name, phone } = order.customer;

// 5. Выводим итоговое сообщение
console.log(
    `Заказ №${order.id} для ${name} (${phone}) ${order.status} по адресу: ${order.delivery.address.city}, ${order.delivery.address.street}, кв. ${order.delivery.address.apartment}`
); */

//Задание 10: Кофейня

// 1. Спрашиваем имя пользователя
let customer = prompt("Как вас зовут?");

if (customer === null || customer.trim() === "") {
    customer = "Гость";
} else {
    customer = customer.trim();
}

// 2. Создаём объект заказа
const order = {
    customer: customer,
    drink: "",
    dessert: false,
    price: 0
};

// 3. Спрашиваем время суток
let time = prompt("Какое сейчас время суток: утро, день или вечер?");

// Приводим ответ к удобному виду
if (time !== null) {
    time = time.trim().toLowerCase();
} else {
    time = "";
}

// 4. Выбираем напиток и устанавливаем цену
if (time === "утро") {
    order.drink = "кофе";
    order.price = 1000;
} else if (time === "день") {
    order.drink = "чай";
    order.price = 700;
} else if (time === "вечер") {
    order.drink = "горячий шоколад";
    order.price = 1200;
} else {
    alert("Ошибка! Выберите утро, день или вечер.");
}

// 5. Предлагаем добавить десерт
if (order.drink !== "") {
    if (confirm("Хотите добавить десерт за 500 ₸?")) {
        order.dessert = true;
        order.price += 500;
    }

    // 6. Проверяем сумму и делаем скидку
    if (order.price >= 1500) {
        order.price = order.price - (order.price * 10 / 100);
    }

    // 7. Деструктуризация объекта
    const { customer, drink, dessert, price } = order;

    const dessertText = dessert ? " + десерт" : "";

    alert(`${customer}, ваш заказ: ${drink}${dessertText}. К оплате: ${price} ₸`);
}
