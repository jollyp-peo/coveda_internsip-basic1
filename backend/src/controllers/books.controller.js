import Books from "../model/books.js";

export const createBook = async (req, res) => {
  try {
    console.log(req.body);
    const { title, author, isbn, publishedYear } = req.body;

    if (!title || !author || !isbn || !publishedYear) {
      return res.status(400).json({ message: "All fields are required" });
    }
    
    const book = new Books({ title, author, isbn, publishedYear });
    await book.save();
    res.status(201).json({ message: "Book created successfully", book });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating book", error: error.message });
  }
};

export const getBooks = async (req, res) => {
  try {
    const books = await Books.find().sort({ createdAt: -1 });
    res.json({ message: "fetching book ", books });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Books.findById(id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ book });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching book", error: error.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, isbn, publishedYear } = req.body;
    const book = await Books.findByIdAndUpdate(
      id,
      { title, author, isbn, publishedYear },
      { new: true },
    );
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Book updated successfully", book });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating book", error: error.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Books.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting book", error: error.message });
  }
};
