const fs = require('node:fs/promises');

module.exports.home = (req, res) => {
  res.render('pages/jokes', {route: "Jokes"});
};

module.exports.list = async (req, res) => { 
  try {
    const path = '../backend/public/data/jokes.json';
    const contents = await fs.readFile(path, 'utf8');
    const jokes = JSON.parse(contents);
    res.render('pages/jokesList', { route: "Jokes", jokes });
  } catch (err) {
    res.status(500).send("Erreur lecture JSON : " + err.message);
  }
};

module.exports.random = async (req, res) => {
  try {
    const path = '../backend/public/data/jokes.json';
    const contents = await fs.readFile(path, 'utf8');
    const jokes = JSON.parse(contents);
    const randomIndex = Math.floor(Math.random() * jokes.length);
    const joke = jokes[randomIndex];
    res.render('pages/jokesRandom', { route: "Random Joke", joke });
  } catch (err) {
    res.status(500).send("Erreur lecture JSON : " + err.message);
  }
};
