const fs = require('fs');

async function upload() {
  const fileData = fs.readFileSync('package.json'); // Dummy file, might reject if not jpg/png
  
  // Let's create a dummy image first
  const dummyImage = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
  fs.writeFileSync('test.png', dummyImage);

  const formData = new FormData();
  formData.append('photo', new Blob([dummyImage], { type: 'image/png' }), 'test.png');

  try {
    const response = await fetch('http://localhost:3000/auth/admins/admin-env/photo', {
      method: 'PATCH',
      body: formData,
    });
    
    console.log("Status:", response.status);
    console.log("Text:", await response.text());
  } catch (e) {
    console.error(e);
  }
}
upload();
