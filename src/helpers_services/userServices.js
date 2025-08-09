import { DatabaseConnection } from "../connections/databaseConnection.js";


export class UserServiceClass {
  static getUserByUserName = (user_name) => {
    return new Promise((resolve, reject) => {
      DatabaseConnection.DB.query('CALL get_user_by_user_name(?)', [user_name], (err, result) => {
        if (err) {
          return reject(err);
        }
        const user = result?.[0]?.[0] || null;
        resolve(user);
      });
    });
  };
}