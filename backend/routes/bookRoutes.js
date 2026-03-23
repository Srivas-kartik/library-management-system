const router = require("express").Router();
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");

// GET BOOKS
router.get("/", async (req, res) => {
  const search = req.query.search || "";

  const books = await Book.find({
    title: { $regex: search, $options: "i" }
  });

  res.json(books);
});

// ADD BOOK
router.post("/", auth, async (req, res) => {
  const { title, author, category, quantity } = req.body;

  const book = new Book({
    title,
    author,
    category,
    quantity,
    available: quantity
  });

  await book.save();
  res.json(book);
});


router.delete("/:id", auth, async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

module.exports = router;