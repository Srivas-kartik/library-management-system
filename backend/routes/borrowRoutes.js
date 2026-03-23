const router = require("express").Router();
const Borrow = require("../models/Borrow");
const Book = require("../models/Book");
const auth = require("../middleware/authMiddleware");


router.post("/issue", auth, async (req, res) => {
  const { bookId, userId } = req.body;

  const book = await Book.findById(bookId);

  if (book.available <= 0) {
    return res.status(400).json("Not Available");
  }

  book.available -= 1;
  await book.save();

  const borrow = new Borrow({ bookId, userId });
  await borrow.save();

  res.json(borrow);
});


router.post("/return", auth, async (req, res) => {
  const borrow = await Borrow.findById(req.body.borrowId);

  const book = await Book.findById(borrow.bookId);

  const days = Math.ceil(
    (new Date() - new Date(borrow.issueDate)) / (1000 * 60 * 60 * 24)
  );

  let fine = days > 7 ? (days - 7) * 10 : 0;

  borrow.returnDate = new Date();
  borrow.fine = fine;
  await borrow.save();

  book.available += 1;
  await book.save();

  res.json({ fine });
});


router.get("/:userId", auth, async (req, res) => {
  const data = await Borrow.find({ userId: req.params.userId })
    .populate("bookId");

  res.json(data);
});

module.exports = router;