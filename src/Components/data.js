
const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    price: 399,
    rating: 4.8,
    stock: 12,
    image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    description: "An easy & proven way to build good habits and break bad ones.",
    availability:true
  },
  {
    id: 2,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    price: 299,
    rating: 4.7,
    stock: 8,
    image: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
    description: "Timeless lessons on wealth, greed, and happiness.",
        availability:true

  },
  {
    id: 3,
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    price: 349,
    rating: 4.6,
    stock: 5,
    image: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    description: "Rules for focused success in a distracted world.",
        availability:true

  },
  {
    id: 4,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    price: 599,
    rating: 4.9,
    stock: 3,
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    description: "A handbook of agile software craftsmanship.",
        availability:true

  },
  {
    id: 5,
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    category: "Finance",
    price: 279,
    rating: 4.5,
    stock: 10,
    image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
    description: "What the rich teach their kids about money.",
        availability:false

  }
];

export default books;

/*
Example usage in dashboard:

import books from './booksData.js';

books.forEach(book => {
  console.log(book.title);
});
*/