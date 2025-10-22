// Завдання 1: Виконання та аналіз прикладів з ходу роботи
let library = [
  { title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", year: 1997, isRead: true },
  { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, isRead: false },
  { title: "1984", author: "George Orwell", year: 1949, isRead: true },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, isRead: false }
];

library.forEach(book => {
  book.bookInfo = function() {
    return `Назва: ${this.title}, Автор: ${this.author}, Рік видання: ${this.year}, Прочитана: ${this.isRead ? "Так" : "Ні"}`;
  };
  book.markAsRead = function() {
    this.isRead = true;
  };
});

function displayLibrary() {
  const output = document.getElementById("library-output");
  output.innerHTML = library.map(book => `<p>${book.bookInfo()}</p>`).join("");
}

// Завдання 2: Додаткові завдання
function calculateAverageYear() {
  if (library.length === 0) return 0;
  const totalYears = library.reduce((sum, book) => sum + book.year, 0);
  return (totalYears / library.length).toFixed(2);
}

function updateLibraryOutputs() {
  library.sort((a, b) => a.year - b.year);
  displayLibrary();
  document.getElementById("average-year").innerText = `Середній рік видання: ${calculateAverageYear()}`;
  const unreadBooks = library.filter(book => !book.isRead);
  document.getElementById("unread-books").innerHTML = unreadBooks.length
    ? unreadBooks.map(book => `<p>${book.bookInfo()}</p>`).join("")
    : "<p>Немає непрочитаних книг</p>";
  const tolkienBook = library.find(book => book.author === "J.R.R. Tolkien");
  document.getElementById("tolkien-book").innerHTML = tolkienBook
    ? `<p>${tolkienBook.bookInfo()}</p>`
    : "<p>Книга Толкіна не знайдена</p>";
}
function addBookToLibrary() {
  const title = prompt("Введіть назву книги:");
  if (!title) return;
  const author = prompt("Введіть автора книги:");
  const year = +prompt("Введіть рік видання книги:");
  const isRead = confirm("Чи прочитана книга?");

  const newBook = { title, author, year, isRead };
  newBook.bookInfo = function() {
    return `Назва: ${this.title}, Автор: ${this.author}, Рік видання: ${this.year}, Прочитана: ${this.isRead ? "Так" : "Ні"}`;
  };
  newBook.markAsRead = function() {
    this.isRead = true;
  };
  library.push(newBook);
  updateLibraryOutputs();
}

// Завдання 3: Індивідуальний проєкт - Колекція настільних ігор
let gameCollection = [
  { title: "Catan", players: "3-4", duration: 60, isPlayed: true },
  { title: "Ticket to Ride", players: "2-5", duration: 45, isPlayed: false },
  { title: "Carcassonne", players: "2-5", duration: 30, isPlayed: true },
  { title: "Pandemic", players: "2-4", duration: 45, isPlayed: false }
];

gameCollection.forEach(game => {
  game.gameInfo = function() {
    return `Назва: ${this.title}, Кількість гравців: ${this.players}, Тривалість: ${this.duration} хв, Пройдено: ${this.isPlayed ? "Так" : "Ні"}`;
  };
  game.markAsPlayed = function() {
    this.isPlayed = true;
  };
});

function displayGames() {
  const output = document.getElementById("games-output");
  output.innerHTML = gameCollection.map(game => `<p>${game.gameInfo()}</p>`).join("");
}

function calculateAverageDuration() {
  if (gameCollection.length === 0) return 0;
  const totalDuration = gameCollection.reduce((sum, game) => sum + game.duration, 0);
  return (totalDuration / gameCollection.length).toFixed(2);
}

function updateGameOutputs() {
  gameCollection.sort((a, b) => a.duration - b.duration);
  displayGames();
  document.getElementById("average-duration").innerText = `Середня тривалість: ${calculateAverageDuration()} хв`;
  const unplayedGames = gameCollection.filter(game => !game.isPlayed);
  document.getElementById("unplayed-games").innerHTML = unplayedGames.length
    ? unplayedGames.map(game => `<p>${game.gameInfo()}</p>`).join("")
    : "<p>Немає непройдених ігор</p>";
  const catanGame = gameCollection.find(game => game.title === "Catan");
  document.getElementById("catan-game").innerHTML = catanGame
    ? `<p>${catanGame.gameInfo()}</p>`
    : "<p>Гра 'Catan' не знайдена</p>";
}

function addGameToCollection() {
  const title = prompt("Введіть назву гри:");
  if (!title) return;
  const players = prompt("Введіть кількість гравців (наприклад, 2-4):");
  const duration = +prompt("Введіть тривалість гри в хвилинах:");
  const isPlayed = confirm("Чи пройдено гру?");

  const newGame = { title, players, duration, isPlayed };
  newGame.gameInfo = function() {
    return `Назва: ${this.title}, Кількість гравців: ${this.players}, Тривалість: ${this.duration} хв, Пройдено: ${this.isPlayed ? "Так" : "Ні"}`;
  };
  newGame.markAsPlayed = function() {
    this.isPlayed = true;
  };
  gameCollection.push(newGame);
  updateGameOutputs();
}

document.addEventListener("DOMContentLoaded", () => {
  const hobbit = library.find(book => book.title === "The Hobbit");
  if (hobbit) hobbit.markAsRead();
  const ticket = gameCollection.find(game => game.title === "Ticket to Ride");
  if (ticket) ticket.markAsPlayed();
  updateLibraryOutputs();
  updateGameOutputs();
});
