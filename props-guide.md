# Props в React - Руководство и практика

## Что такое Props?

**Props** (сокращение от "properties") - это способ передачи данных от родительского компонента к дочернему. Думайте о props как об аргументах функции.

### Основные характеристики Props

1. **Только для чтения** - компонент не может изменить полученные props
2. **Передаются сверху вниз** - от родителя к ребенку
3. **Могут быть любого типа** - строки, числа, массивы, объекты, функции
4. **Динамические** - можно передавать переменные, а не только статические значения

## Синтаксис

### Простая передача props

```jsx
// Родительский компонент
function App() {
  return <Greeting name="Иван" age={25} />;
}

// Дочерний компонент
function Greeting(props) {
  return (
    <div>
      <h2>Привет, {props.name}!</h2>
      <p>Возраст: {props.age}</p>
    </div>
  );
}
```

### Деструктуризация props (рекомендуемый способ)

```jsx
// Вместо props.name и props.age
function Greeting({ name, age }) {
  return (
    <div>
      <h2>Привет, {name}!</h2>
      <p>Возраст: {age}</p>
    </div>
  );
}
```

### Значения по умолчанию

```jsx
function Greeting({ name = "Гость", age = 18 }) {
  return <h2>Привет, {name}! Возраст: {age}</h2>;
}

// Использование
<Greeting /> // Привет, Гость! Возраст: 18
<Greeting name="Мария" /> // Привет, Мария! Возраст: 18
```

## Типы данных в Props

### 1. Строки

```jsx
<Component title="Заголовок" />
// или
<Component title={'Заголовок'} />
```

### 2. Числа

```jsx
<Component count={42} price={99.99} />
```

### 3. Булевы значения

```jsx
<Component isActive={true} isVisible={false} />
// Краткая запись для true:
<Component isActive />
```

### 4. Массивы

```jsx
const fruits = ["Яблоко", "Банан", "Груша"];
<Component items={fruits} />;
```

### 5. Объекты

```jsx
const user = { name: "Иван", age: 25 };
<Component user={user} />;
```

### 6. Функции

```jsx
<Component onClick={() => alert("Клик!")} />
```

## Примеры использования

### Пример 1: Карточка товара

```jsx
function ProductCard({ name, price, image, inStock }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p className="price">{price} ₽</p>
      {inStock ? (
        <button>Купить</button>
      ) : (
        <p style={{ color: "red" }}>Нет в наличии</p>
      )}
    </div>
  );
}

// Использование
function App() {
  return (
    <div>
      <ProductCard
        name="Ноутбук"
        price={45000}
        image="laptop.jpg"
        inStock={true}
      />
      <ProductCard
        name="Телефон"
        price={25000}
        image="phone.jpg"
        inStock={false}
      />
    </div>
  );
}
```

### Пример 2: Передача функции через props

```jsx
function Button({ text, onClick, color = "blue" }) {
  return (
    <button
      onClick={onClick}
      style={{ backgroundColor: color, color: "white", padding: "10px" }}
    >
      {text}
    </button>
  );
}

function App() {
  const handleSave = () => {
    alert("Данные сохранены!");
  };

  const handleDelete = () => {
    alert("Данные удалены!");
  };

  return (
    <div>
      <Button text="Сохранить" onClick={handleSave} color="green" />
      <Button text="Удалить" onClick={handleDelete} color="red" />
    </div>
  );
}
```

## Специальный prop: children

`children` - это специальный prop, который содержит всё, что находится между открывающим и закрывающим тегами компонента.

```jsx
function Card({ children }) {
  return (
    <div style={{ border: "2px solid blue", padding: "20px" }}>{children}</div>
  );
}

// Использование
function App() {
  return (
    <Card>
      <h2>Заголовок</h2>
      <p>Это содержимое карточки</p>
      <button>Кнопка</button>
    </Card>
  );
}
```

## Частые ошибки

###  Неправильно: Изменение props

```jsx
function Component({ count }) {
  count = count + 1; // ОШИБКА! Props только для чтения
  return <div>{count}</div>;
}
```

###  Правильно: Использование state

```jsx
function Component({ initialCount }) {
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
```
###  Неправильно: Забыли фигурные скобки

```jsx
<Component count="5" /> // count будет строкой "5", а не числом 5
```

###  Правильно: Используем фигурные скобки

```jsx
<Component count={5} /> // count будет числом 5
```

---

## Практические задания

### Задание 1: Компонент профиля пользователя

#### Описание

Создайте компонент `UserProfile`, который отображает информацию о пользователе.

#### Требования

- Props: `avatar`, `username`, `email`, `isVerified`
- Отобразите аватар (изображение)
- Отобразите имя пользователя
- Отобразите email
- Если `isVerified === true`, покажите зеленую галочку ✅ рядом с именем
- Если `isVerified === false`, покажите "Не подтвержден"

#### Подсказки

```jsx
function UserProfile({ avatar, username, email, isVerified }) {
  // ваш код
}
```
