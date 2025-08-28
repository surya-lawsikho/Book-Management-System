import { Request, Response } from "express";
import { bookSchema, updateBookSchema } from "../schemas/bookSchema";
import { getAllBooksPublic, getBookById, adminAddBook, adminUpdateBook, adminDeleteBook, adminGetAllBooks } from "../services/bookService";

export const getAllBooksPublicController = async (_req: Request, res: Response) => {
  const books = await getAllBooksPublic();
  res.json(books);
};

export const getBookByIdController = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const book = await getBookById(id);
  res.json(book);
};

export const adminAddBookController = async (req: Request, res: Response) => {
    const data = bookSchema.parse(req.body);
    const book = await adminAddBook(data);
    res.json(book);
  };

export const adminUpdateBookController = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = updateBookSchema.parse(req.body);
  const book = await adminUpdateBook(id, data);
  res.json(book);
};

export const adminDeleteBookController = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const result = await adminDeleteBook(id);
  res.json(result);
};

export const adminGetAllBooksController = async (_req: Request, res: Response) => {
  const books = await adminGetAllBooks();
  res.json(books);
};