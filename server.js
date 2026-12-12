const express = require('express');

const pdfkit = require('pdfkit');

const app = express();
app.use(
    cors({
      credentials: true,
    })
  );
// Middleware
app.use(express.urlencoded());
app.use(express.json());

// Route to generate PDF
app.post('/api/generate-pdf', (req, res) => {
  const { name, email } = req.body;

  const doc = new pdfkit();
  doc.pipe(res); // send PDF as response

  doc.fontSize(16).text(`Name: ${name}`, 100, 100);
  doc.fontSize(16).text(`Email: ${email}`, 100, 150);
  // add other form fields to PDF

  doc.end();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
