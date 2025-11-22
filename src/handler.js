const { nanoid } = require("nanoid");
const books = require("./books.js");

function addBooksHandler(request, h) {
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = request.payload;

  if (!name) {
    return h
      .response({
        status: "fail",
        message: "Gagal menambahkan buku. Mohon Isi Nama Buku",
      })
      .code(400);
  }

  if (parseInt(readPage) > parseInt(pageCount)) {
    return h
      .response({
        status: "fail",
        message:
          "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
      })
      .code(400);
  }

  const id = nanoid(16);
  const finished = parseInt(readPage) === parseInt(pageCount) ? true : false;
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;

  const newBooks = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt,
    updatedAt,
  };

  books.push(newBooks);

  const isSucces = books.filter((books) => id === books.id);
  if (!isSucces) {
    return h
      .response({
        status: "fail",
        message: "Gagal menambahkan buku",
      })
      .code(500);
  }

  return h
    .response({
      status: "succes",
      message: "Buku berhasil ditambahkan",
      data: {
        bookId: id,
      },
    })
    .code(201);
}
function getAllBooksHandler(request, h) {
  const { reading } = request.query;

  let listBooks;

  if (reading == undefined) {
    listBooks = books.map((book) => ({
      id: book.id,
      name: book.name,
      publisher: book.publisher,
    }));

    return h.response({
      status: "succes",
      data: {
        books: listBooks,
      },
    });
  } else {
    const read = reading === "1" ? true : false;

    listBooks = books
      .filter((book) => book.reading === read)
      .map((book) => ({
        id: book.id,
        name: book.name,
        publisher: book.publisher,
        reading: book.reading,
      }));

    return h
      .response({
        status: "succes",
        data: {
          books: listBooks,
        },
      })
      .code(200);
  }
}

function getBooksByIdHandler(request, h) {
  const { id } = request.params;

  const book = books.filter((book) => book.id === id);

  if (book.length <= 0 || book == undefined) {
    return h
      .response({
        status: "fail",
        message: "Buku tidak ditemukan",
      })
      .code(404);
  }

  return h.response({
    status: "succes",
    data: {
      book: book,
    },
  });
}

function editBooksByIdHandler(request, h) {
  const { id } = request.params;
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = request.payload;

  const findBook = books.findIndex((book) => book.id === id);
  if (findBook === -1) {
    return h
      .response({
        status: "fail",
        message: "Gagal memperbarui buku, Id tidak ditemukan",
      })
      .code(404);
  }

  if (!name) {
    return h
      .response({
        status: "fail",
        message: "Gagal memperbarui buku. Mohon isi nama buku",
      })
      .code(400);
  }

  if (parseInt(readPage) > parseInt(pageCount)) {
    return h
      .response({
        status: "fail",
        message:
          "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
      })
      .code(400);
  }

  const updatedAt = new Date().toISOString();
  books[findBook] = {
    ...books[findBook],
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
    updatedAt,
  };
  return h
    .response({
      status: "succes",
      message: "Buku berhasil diperbarui",
    })
    .code(200);
}

function deleteBooksByIdHandler(request, h) {
  const { id } = request.params;

  const findBook = books.findIndex((book) => book.id === id);

  if (findBook === -1) {
    return h
      .response({
        status: "fail",
        message: "Buku gagal dihapus, Id tidak ditemukan",
      })
      .code(404);
  }

  books.splice(findBook, 1);
  return h
    .response({
      status: "succes",
      message: "Buku berhasil dihapus",
    })
    .code(200);
}
module.exports = {
  addBooksHandler,
  getAllBooksHandler,
  getBooksByIdHandler,
  editBooksByIdHandler,
  deleteBooksByIdHandler,
};
