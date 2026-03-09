/**
Реализуйте функцию:
export function wrap(
  text: string,
  border: string,
  width: number,
  height: number
): string


Функция должна вернуть строку, представляющую собой прямоугольную рамку из символов border заданной ширины и высоты,
внутри которой по центру (по вертикали и горизонтали) размещён текст.

Пример:

Ввод:
wrap("Hello", "*", 10, 5)

Ожидаемый вывод:
**********
*        *
* Hello  *
*        *
**********
 */

function wrap(text, border, width, height) {
  // Проверяем, что border — ровно один символ
  if (border.length !== 1) {
    throw new Error("Border must be a single character");
  }

  // Минимальный размер рамки — 3×3
  if (width < 3 || height < 3) {
    throw new Error("Width and height must be at least 3");
  }

  // Корректно считаем длину текста (учитывая Unicode, например emoji)
  const textLength = [...text].length;

  // Проверяем, что текст помещается внутрь рамки
  if (textLength > width - 2) {
    throw new Error("Text does not fit inside the box");
  }

  // Верхняя и нижняя границы рамки — просто border повторённый width раз
  const topBottom = border.repeat(width);

  // Пустая строка внутри рамки: border + пробелы + border
  const emptyLine = border + " ".repeat(width - 2) + border;

  // Вертикальный отступ сверху (нижний вычисляется автоматически)
  // height - 3 → убираем верхнюю, нижнюю и строку с текстом
  const verticalPadding = Math.floor((height - 3) / 2);

  // Строка с текстом:
  // border + пробел + текст + оставшиеся пробелы + border
  const paddedText =
    border +
    " " +
    text +
    " ".repeat(width - 3 - textLength) +
    border;

  // Собираем все строки рамки в массив
  const lines = [
    topBottom,                                 // верхняя граница
    ...Array(verticalPadding).fill(emptyLine), // верхние пустые строки
    paddedText,                                // строка с текстом
    ...Array(height - 2 - verticalPadding - 1).fill(emptyLine), // нижние пустые строки
    topBottom                                  // нижняя граница
  ];

  // Склеиваем строки через перенос строки
  return lines.join("\n");
}

// Пример запуска
console.log(wrap("Hello", "*", 10, 5));


/**
Требования:

1. border должен быть одним символом.
Если длина строки border ≠ 1 — выбросить ошибку.
2. width и height должны быть не меньше 3.
Иначе выбросить ошибку.
3. Текст должен помещаться по ширине.
Если длина текста (с учётом Unicode) больше width - 2 — выбросить ошибку.
4. Текст должен быть выровнен
• по горизонтали — с одним пробелом слева и остальными справа
  • по вертикали — по центру (если нечётно, верхний отступ меньше)

5. Рамка должна иметь:• верхнюю и нижнюю строки, полностью состоящие из border
  • внутренние строки, начинающиеся и заканчивающиеся border, с пробелами внутри

6. Функция должна возвращать одну строку, где строки разделены \n.
7. Код должен быть чистым, читаемым и не использовать сторонние библиотеки.

 */