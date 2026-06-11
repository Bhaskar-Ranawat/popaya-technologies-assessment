const express = require("express");
const app = express();

app.use(express.json());

const users = [
  { id: 1, name: "Amit", email: "amit@test.com" },
  { id: 2, name: "Riya", email: "riya@test.com" },
];

const notes = [
  { id: 1, title: "Note 1", content: "Content 1", userId: 1 },
  { id: 2, title: "Note 2", content: "Content 2", userId: 2 },
];

app.get("/", (req, res) => {
  res.send("Testing assigment");
});

// Bug 2
app.get("/users", (req, res) => {
  res.send(users);
});

// Bug 3
app.get("/users/:id", (req, res) => {
  const id = req.params.id;
  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: "Invalid user id" });
  }
  const user = users.find((u) => u.id === Number(id));
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found!" });
  }
  res
    .status(200)
    .json({ success: true, message: "User found successfully", data: user });
});

// Bug 4
function getUserById(id) {
  const user = users.find((u) => u.id === id);
  return user;
}

// Bug 5
app.get("/notes/count", (req, res) => {
  const total = notes.length;
  res.send({ total });
});

// Bug 6 --> function fetchExternalData() is not defined anywhere
app.get("/external-data", async (req, res) => {
  const data = fetchExternalData();
  res.send(data);
});

// Bug 7 single equals to is used instead of double or triple
app.get("/notes", (req, res) => {
  if ((notes = [])) {
    console.log("No notes found");
  }
  res.send(notes);
});

function generateNoteId() {
  return Math.random() * 1000;
}

// Bug 9
app.post("/notes", (req, res) => {
  const { title, content, userId } = req.body;
  // Bug 8
  const newId = generateNoteId();
  // Enhancement for validation
  if (!title && !content) {
    return res.send("Invalid input");
  }
  const newNote = {
    id: newId,
    title: title,
    content: content,
    userId: userId,
  };

  notes.push(newNote);
  res.send(newNote);
});

app.delete("/notes/:id", (req, res) => {
  // Bug 10
  const id = Number(req.params.id);
  // Bug 11
  // const userId = req.user.id; //coming from the auth middleware
  const userId = Number(req.body.id); //just for testing, sending the user's id from postman's body
  const noteIndex = notes.findIndex((n) => n.id === id && n.userId === userId);
  if (noteIndex === -1) {
    return res.status(404).json({ success: false, message: "Note not found" });
  }
  notes.splice(noteIndex, 1);
  res.send({ message: "Note deleted" });
});

// Bug 12
app.put("/users/:id", (req, res) => {
  const id = req.params.id;
  const { name } = req.body;
  const user = users.find((u) => u.id == id);
  // Assigning a  value (username) that was never declared and initialized, Not defined
  user.name = name;
  res.send(user);
});

// Bug 13
app.get("/user-notes/:userId", (req, res) => {
  const userId = Number(req.params.userId);
  // check and return early if the userId is not a valid number
  if (isNaN(userId)) {
    return res.status(400).json({ success: false, message: "Invalid user id" });
  }
  // Assignment operator used instead of comparison operator
  const userNotes = notes.filter((n) => n.userId === userId);
  // edge case if no userNotes are found
  if (userNotes.length === 0) {
    return res
      .status(404)
      .json({ success: false, message: "Notes not found for the user" });
  }
  res.send(userNotes);
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Bug 14
  if (email === "admin@test.com" && password === "123456") {
    res.send({ message: "Login successful" });
  } else {
    res.send({ message: "Invalid credentials" });
  }
});

// Bug 15
app.get("/profile/:id", (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: "Invalid number" });
  }
  const user = users.find((u) => u.id === id);
  if (!user || user.length === 0) {
    return res.status(404).json({ success: false, message: "User not found" });
  }
  res.send(user.name);
  // res.send(user[0]?.name);
});

// Bug 16
app.post("/sum", (req, res) => {
  const a = Number(req.body.a);
  const b = Number(req.body.b);
  const total = a + b;
  res.send({ total });
});
const port = 3000;

// Bug 1
app.listen(port, () => {
  console.log(`The server is up at http://localhost:${port}`);
});
