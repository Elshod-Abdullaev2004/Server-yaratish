const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

let users = ["Ali", "Vali", "Abbos"];

app.use(bodyParser.urlencoded({ extended: false }));

app.get("/users", (req, res) => {
  let userList = users.map((user) => `<li>${user}</li>`).join("");
  let html = `
        <h1>Users List</h1>
        <ul id="user-list">
            ${userList}
        </ul>
        <button onclick="window.location.reload()">Обновить</button>
        <h2>Добавить нового пользователя</h2>
        <form action="/users" method="POST">
            <input type="text" name="name" placeholder="Введите имя" required>
            <button type="submit">Добавить</button>
        </form>
    `;
  res.send(html);
});

app.post("/users", (req, res) => {
  const name = req.body.name?.trim();

  if (!name) {
    return res.status(400).send("Name required");
  }
  if (name.length < 3) {
    return res.status(400).send("Min 3 chars");
  }
  if (users.includes(name)) {
    return res.status(400).send("Already exists");
  }

  users.push(name);

  let userList = users.map((user) => `<li>${user}</li>`).join("");
  let html = `
        <h1>Users List</h1>
        <ul id="user-list">
            ${userList}
        </ul>
        <button onclick="window.location.reload()">Обновить</button>
        <h2>Добавить нового пользователя</h2>
        <form action="/users" method="POST">
            <input type="text" name="name" placeholder="Введите имя" required>
            <button type="submit">Добавить</button>
        </form>
        <p style="color:green;">Пользователь "${name}" добавлен!</p>
    `;
  res.send(html);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/users`);
});
