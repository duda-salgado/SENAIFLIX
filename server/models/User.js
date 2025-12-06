// Simulação de banco de dados em memória
// Em produção, substitua por um banco de dados real (MongoDB, PostgreSQL, etc.)
let users = [
  {
    id: 1,
    email: 'admin@senai.com',
    password: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', // senha: admin123
    role: 'admin',
    name: 'Administrador'
  }
];

class User {
  static async findByEmail(email) {
    return users.find(u => u.email === email);
  }

  static async findById(id) {
    return users.find(u => u.id === id);
  }

  static async create(userData) {
    const newUser = {
      id: users.length + 1,
      ...userData,
      role: 'user'
    };
    users.push(newUser);
    return newUser;
  }

  static async getAll() {
    return users.map(u => {
      const { password, ...userWithoutPassword } = u;
      return userWithoutPassword;
    });
  }
}

module.exports = User;

