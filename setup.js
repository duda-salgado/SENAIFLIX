const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

console.log('🔧 Configurando SenaiFlix...\n');

// Gerar hash para senha admin123
bcrypt.hash('admin123', 10).then(hash => {
  console.log('✅ Hash gerado para senha "admin123":');
  console.log(hash);
  console.log('\n📝 Este hash já está configurado no arquivo server/models/User.js');
  console.log('\n✨ Configuração concluída!');
  console.log('\n📋 Credenciais do administrador:');
  console.log('   Email: admin@senai.com');
  console.log('   Senha: admin123\n');
});

