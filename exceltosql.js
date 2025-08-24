const fs = require('fs');
const xlsx = require('xlsx');

const workbook = xlsx.readFile('WebsiteProducts.xlsx');
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const data = xlsx.utils.sheet_to_json(sheet, { header: 1 });

let sql = 'INSERT INTO products (name, category, description, image_url) VALUES\n';
let rows = [];

// Skip header row by starting at index 1
for (let i = 1; i < data.length; i++) {
  const [nameRaw, categoryRaw, descriptionRaw, imageUrlsRaw] = data[i];

  if (!nameRaw || !categoryRaw) continue;

  const name = nameRaw.replace(/'/g, "''");
  const category = categoryRaw.toLowerCase().trim();
  const description = descriptionRaw ? descriptionRaw.replace(/'/g, "''") : 'Product description coming soon.';
  const imageUrls = imageUrlsRaw ? imageUrlsRaw.split(',').map(url => url.trim()) : ['default-image.jpg'];

  imageUrls.forEach((img) => {
    rows.push(`('${name}', '${category}', '${description}', '${img}')`);
  });
}

sql += rows.join(',\n') + ';\n';

fs.writeFileSync('insert_products.sql', sql);
console.log('SQL file created: insert_products.sql');