// У тебя есть массив пользователей в «грязном» виде:

const rawUsers = [
  { name: '  Alice  ', age: '25', active: 'yes' },
  { name: 'bob', age: 30, active: false },
  { name: '  CHARLIE', age: ' 40 ', active: 'no' }
];


/*
Требования к нормализации
name:
убрать лишние пробелы, привести к формату: первая буква заглавная, остальные строчные
' CHARLIE' → 'Charlie'

age:
привести к числу, убрать пробелы
' 40 ' → 40

active:
'yes' → true
'no' → false
булевы значения оставить как есть
*/

/**
 * Приводит массив пользователей к нормализованному виду.
 *
 * @param {Array} users - массив объектов вида { name, age, active }
 * @returns {Array} новый массив нормализованных пользователей
 */
function normalizeUsers(users) {
}

console.log('INPUT:', rawUsers);
console.log('OUTPUT:', normalizeUsers(rawUsers));
