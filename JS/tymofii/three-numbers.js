// 1. Знаходимо три текстові поля за їхніми ID
const num1Input = document.getElementById('thr-num-1');
const num2Input = document.getElementById('thr-num-2');
const num3Input = document.getElementById('thr-num-3');

// Знаходимо абзац, куди будемо виводити результат (за класом)
const resultText = document.querySelector('.biggest-number');

// 2. Створюємо функцію, яка перевіряє числа та знаходить найбільше
function findBiggestNumber() {
    // Перетворюємо значення в числа (якщо там порожньо або текст — отримаємо NaN)
    const n1 = parseFloat(num1Input.value);
    const n2 = parseFloat(num2Input.value);
    const n3 = parseFloat(num3Input.value);

    // Створюємо масив тільки з коректних чисел (ігноруємо порожні поля або текст)
    const validNumbers = [];
    if (!isNaN(n1)) validNumbers.push(n1);
    if (!isNaN(n2)) validNumbers.push(n2);
    if (!isNaN(n3)) validNumbers.push(n3);

    // 3. Якщо користувач ввів хоча б одне число
    if (validNumbers.length > 0) {
        // Знаходимо максимум серед введених чисел
        const maxNumber = Math.max(...validNumbers);
        // Оновлюємо текст на сторінці
        resultText.textContent = `Найбільше число, яке ви ввели - ${maxNumber}`;
    } else {
        // Якщо всі поля порожні
        resultText.textContent = 'Найбільше число, яке ви ввели - (число)';
    }
}

// 4. Вішаємо «слухач подій» на кожне поле. 
// Функція буде спрацьовувати автоматично при кожній зміні символу
num1Input.addEventListener('input', findBiggestNumber);
num2Input.addEventListener('input', findBiggestNumber);
num3Input.addEventListener('input', findBiggestNumber);