const bcrypt = require('bcryptjs');
const hash = '$2a$10$3GKpKgyClw7lbm.bO36Ooee8EK4f8EZ/bQ93zeClZVR7b6ZW0lYTW';
const result = bcrypt.compareSync('admin123', hash);
console.log('Senha coincide com hash?', result);
console.log('Hash:', hash);
