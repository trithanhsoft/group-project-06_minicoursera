import bcrypt from 'bcryptjs'; 
// (Lưu ý: Nếu file của bạn là đuôi .cjs thì đổi lại thành: const bcrypt = require('bcryptjs'); nhé)

const saltRounds = 10;
const learner2Hash = bcrypt.hashSync('Learner@123', saltRounds);

console.log(`
--- COPY ĐOẠN SQL BÊN DƯỚI ĐỂ CHẠY TRONG SQL SERVER ---

UPDATE dbo.users SET password_hash = '${learner2Hash}' WHERE email = 'learner2@example.com';

-------------------------------------------------------
`);