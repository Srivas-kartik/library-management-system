const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema({
  userId: String,
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book"
  },
  issueDate: {
    type: Date,
    default: Date.now
  },
  returnDate: Date,
  fine: Number
});

module.exports = mongoose.model("Borrow", borrowSchema);