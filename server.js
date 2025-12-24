const express = require('express');
const app = express();
app.use(express.json());

const articles = require('./data/articles');
const { authenticate, currentUser } = require('./middleware/authenticate');
const { authorizeAdmin, authorizeMemberOrAdmin } = require('./middleware/authorize');

app.use(authenticate);

// ===== Routes =====

// Semua orang bisa baca artikel
app.get('/articles', (req, res) => {
  res.json(articles);
});

// Admin bisa tambah artikel
app.post('/articles', authorizeAdmin, (req, res) => {
  const newArticle = {
    id: articles.length + 1,
    title: req.body.title,
    content: req.body.content,
    authorId: req.user.id
  };
  articles.push(newArticle);
  res.json(newArticle);
});

// Member bisa tambah artikel sendiri
app.post('/articles/member', authorizeMemberOrAdmin, (req, res) => {
  if (req.user.role !== "member") {
    return res.status(403).json({ message: "Hanya member yang bisa akses" });
  }
  const newArticle = {
    id: articles.length + 1,
    title: req.body.title,
    content: req.body.content,
    authorId: req.user.id
  };
  articles.push(newArticle);
  res.json(newArticle);
});

// Update artikel
app.put('/articles/:id', authorizeMemberOrAdmin, (req, res) => {
  const article = articles.find(a => a.id == req.params.id);
  if (!article) return res.status(404).json({ message: "Artikel tidak ditemukan" });

  if (req.user.role === "admin" || article.authorId === req.user.id) {
    article.title = req.body.title;
    article.content = req.body.content;
    return res.json(article);
  }

  res.status(403).json({ message: "Tidak punya akses" });
});

// Delete artikel
app.delete('/articles/:id', authorizeMemberOrAdmin, (req, res) => {
  const index = articles.findIndex(a => a.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Artikel tidak ditemukan" });

  const article = articles[index];

  if (req.user.role === "admin" || article.authorId === req.user.id) {
    articles.splice(index, 1);
    return res.json({ message: "Artikel dihapus" });
  }

  res.status(403).json({ message: "Tidak punya akses" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
