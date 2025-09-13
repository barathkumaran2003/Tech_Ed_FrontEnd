const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'src/images')); // Save files to the images folder
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`); // Use a unique filename
  },
});

const upload = multer({ storage });

app.use(express.json());

// Endpoint to handle image uploads
app.post('/upload', upload.single('image'), (req, res) => {
  if (req.file) {
    res.json({ imagePath: `/images/${req.file.filename}` });
  } else {
    res.status(400).send('No file uploaded.');
  }
});

// Serve static files from the images folder
app.use('/images', express.static(path.join(__dirname, 'src/images')));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});