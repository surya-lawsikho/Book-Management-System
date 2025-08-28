import { AppDataSource } from "../../ormconfig";
import { Book } from "../entities/Book";
import { redis } from "../config/redis";

const bookRepo = AppDataSource.getRepository(Book);

// PUBLIC/USER READ
export const getAllBooksPublic = async () => {
  const cached = await redis.get("books:public");
  if (cached) return JSON.parse(cached);
  const books = await bookRepo.find({ relations: ["user"] });
  await redis.set("books:public", JSON.stringify(books), "EX", 60);
  return books;
};

export const getBookById = async (id: number) => {
  const book = await bookRepo.findOne({ where: { id }, relations: ["user"] });
  if (!book) throw new Error("Book not found");
  return book;
};

// ADMIN WRITE
// ownerUserId is optional; if omitted => global book (no owner)
export const adminAddBook = async (bookData: any) => {
    const book = bookRepo.create({ ...bookData }); // no user set -> global
    await bookRepo.save(book);
    await redis.del("books:public");
    await redis.del("books:all");
    return book;
  };

export const adminUpdateBook = async (bookId: number, bookData: any) => {
  const book = await bookRepo.findOne({ where: { id: bookId } });
  if (!book) throw new Error("Book not found");
  Object.assign(book, bookData);
  await bookRepo.save(book);
  await Promise.all([redis.del("books:public"), redis.del("books:all")]);
  return book;
};

export const adminDeleteBook = async (bookId: number) => {
  const book = await bookRepo.findOne({ where: { id: bookId } });
  if (!book) throw new Error("Book not found");
  await bookRepo.remove(book);
  await Promise.all([redis.del("books:public"), redis.del("books:all")]);
  return { message: "Book deleted successfully" };
};

export const adminGetAllBooks = async () => {
  const cached = await redis.get("books:all");
  if (cached) return JSON.parse(cached);
  const books = await bookRepo.find({ relations: ["user"] });
  await redis.set("books:all", JSON.stringify(books), "EX", 60);
  return books;
};