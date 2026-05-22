# Лабораторна робота №3

## Тема
Робота з Gesture Handler у React Native. Реалізація мобільної гри-клікера.

---

# Мета роботи

Ознайомитися з бібліотекою `react-native-gesture-handler` та реалізувати мобільний застосунок із підтримкою різних типів жестів:
- Tap Gesture
- Double Tap Gesture
- Long Press Gesture
- Pan Gesture
- Pinch Gesture
- Fling Gesture

---

# Використані технології

- React Native
- Expo
- react-native-gesture-handler
- react-native-reanimated
- React Navigation
- JavaScript

---

# Інструкція запуску проєкту

## 1. Клонування репозиторію

```bash
git clone
```

---

## 2. Перехід у папку проєкту

```bash
cd lab3
```

---

## 3. Встановлення залежностей

```bash
npm install
```

---

## 4. Запуск Expo

```bash
npx expo start --tunnel
```

---

## 5. Запуск на смартфоні

1. Встановити застосунок Expo Go
2. Відсканувати QR-код
3. Дочекатися завантаження застосунку

---

# Структура проєкту

```text
lab3/
│
├── screens/
│   ├── GameScreen.js
│   └── SettingsScreen.js
│
├── App.js
├── package.json
└── README.md
```

---

# Опис реалізованого функціоналу

## 1. Gesture система

У застосунку реалізовані наступні жести:

### Tap Gesture
Одне натискання додає:
- +1 очко

---

### Double Tap Gesture
Подвійне натискання додає:
- +5 очок

---

### Long Press Gesture
Утримання елемента протягом 3 секунд:
- додає випадкову кількість очок

---

### Pan Gesture
Дозволяє:
- перетягувати об’єкт по екрану

---

### Pinch Gesture
Дозволяє:
- масштабувати елемент
- отримувати бонусні очки

---

### Fling Gesture

#### Swipe Right
- додає +20 очок

#### Swipe Left
- віднімає -10 очок

---

# 2. Система очок та рівнів

Реалізовано:
- підрахунок очок
- автоматичне збільшення рівня
- повідомлення про перемогу після 100 очок

---

# 3. Reset система

Кнопка RESET:
- скидає рахунок
- повертає початковий масштаб
- повертає об’єкт у стартову позицію

---

# 4. Settings Screen

Створено окремий екран налаштувань.

Користувач може:
- вмикати та вимикати Tap Gesture
- вмикати та вимикати Double Tap
- вмикати та вимикати Long Press
- вмикати та вимикати Swipe Gesture

---

# 5. Light / Dark Theme

У застосунку реалізовано:
- світлу тему
- темну тему

Theme система реалізована через:
- dynamic theme object
- зміну кольорів інтерфейсу в реальному часі

---

# 6. Bottom Tab Navigation

У застосунку реалізовано:
- навігацію між екранами
- іконки вкладок
- активний стан вкладок

---

# Скріншоти роботи застосунку

## Головний екран гри
<img src="./screenshots/screen_1.jpg" width="200" alt="Головний екран">


---

## Приклади роботи
<img src="./screenshots/screen_2.jpg" width="200" alt="Приклад1">
<img src="./screenshots/screen_3.jpg" width="200" alt="Приклад2">

---

## Екран налаштувань
<img src="./screenshots/screen_4.jpg" width="200" alt="Налаштування">

---

## Dark Theme
<img src="./screenshots/screen_5.jpg" width="200" alt="DarkTheme1">
<img src="./screenshots/screen_6.jpg" width="200" alt="DarkTheme2">

---

# Висновки

У ході виконання лабораторної роботи було:
- вивчено роботу бібліотеки `react-native-gesture-handler`;
- реалізовано підтримку різних типів жестів;
- створено мобільну гру-клікер;
- реалізовано систему навігації;
- реалізовано систему тем;
- отримано практичні навички роботи з Gesture API у React Native.

Під час виконання роботи було освоєно:
- GestureDetector;
- Gesture API;
- Animated API;
- React Navigation;
- динамічну стилізацію інтерфейсу.

## Автор

Студент: *Гірук О.О.* 
Група: *ЗІПЗ-23-1*


