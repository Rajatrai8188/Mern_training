import axios from 'axios';
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

app.get('/api/products', async (req, res) => {
  try {
    const fdata = await axios.get("https://fakestoreapi.com/products");
    res.json(fdata.data); // ✅ send the array directly
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});