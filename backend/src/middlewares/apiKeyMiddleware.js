const API_KEY = 'AIzaSyCNfgGLVhEo6WopNH0GmOpYluO9Q5MYB8U';

module.exports = function (req, res, next) {
  const key = req.headers['x-api-key'];
  if (key !== API_KEY) {
    return res.status(401).json({ error: 'Invalid API key' });
  }
  next();
};