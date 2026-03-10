const express = require("express");
const cors = require("cors");
const multer = require("multer");




const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });  
app.use("/uploads", express.static("uploads"));
let items = [];
let currentId = 1;

// GET items
app.get("/api/items", (req, res) => {
  res.json(items);
});



// ADD item
app.post("/api/items", upload.single("image"), (req, res) => {
  const newItem = {
    id: currentId++,
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    image: req.file ? req.file.filename : null
  };

  items.push(newItem);
  res.json({ message: "Item added", item: newItem });
});

// GET items by id
app.get("/api/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find((i) => i.id === id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  res.json(item);
});

// UPDATE items
app.put("/api/items/:id", upload.single("image"), (req, res) => {

  const id = parseInt(req.params.id);
  const item = items.find((i) => i.id === id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  item.name = req.body.name;
  item.description = req.body.description;
  item.price = req.body.price;

  if (req.file) {
    item.image = req.file.filename;
  }

  res.json({ message: "Item updated", item });
});

// DELETE items
app.delete("/api/items/:id", (req, res) => {

  const id = parseInt(req.params.id);
  const index = items.findIndex((i) => i.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  items.splice(index, 1);
  res.json({ message: "Item deleted" });
});



app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});