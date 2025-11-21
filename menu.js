// npm install express cors
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const menu = menuItems; // eyni strukturu burda da istifadə edə bilərsən
const i18n = translations;

// Bütün menyu
app.get("/api/menu", (req, res) => {
    res.json(menu);
});

// Tərcümələr
app.get("/api/translations", (req, res) => {
    res.json(i18n);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`La Perla API running on port ${PORT}`);
});
