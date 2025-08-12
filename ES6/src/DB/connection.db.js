

const express = require('express');
const mongoose = require('mongoose');
const noteRoutes = require('./routes/noteRoutes');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();

app.use(express.json());
const uri = process.env.DB_URI
mongoose.connect(uri,  {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('DB connected 👌'))
.catch(err => console.log(err));


app.use('/notes', noteRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'fail to connect on DB ❌`',error });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port${PORT}`));