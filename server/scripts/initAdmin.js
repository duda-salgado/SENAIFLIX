const bcrypt = require('bcryptjs');

// Gerar hash para senha admin123
bcrypt.hash('admin123', 10).then(hash => {
  console.log('Hash para senha "admin123":');
  console.log(hash);
  console.log('\nCopie este hash para o arquivo server/models/User.js');
});

