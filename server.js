const express = require("express");
const path = require("path");
const config = require("./config");
const gameController = require("./controllers/gameController");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/play", gameController.play);
app.get("/grid", gameController.getGrid);
app.post("/reset", gameController.reset);

app.listen(config.PORT, () => {
    console.log("Serveur lancé sur http://localhost:" + config.PORT);
});


