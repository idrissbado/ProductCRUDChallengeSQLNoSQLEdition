# 🛠️ Product CRUD Challenge: SQL & NoSQL Edition

![Product Icon](https://img.icons8.com/fluency/48/000000/product.png)

A professional Node.js project demonstrating CRUD operations for Product data using both MongoDB (Mongoose) and MySQL (mysql2).

**Author:** Idriss Bado

---

## 🚀 Features
- Full CRUD for Product with both MongoDB (NoSQL) and MySQL (SQL)
- Consistent API design across both controllers
- Easy to compare and learn differences between Mongoose and SQL queries

## 🗃️ Product Model
| Field    | Type    | Required | Default |
|----------|---------|----------|---------|
| id       | Auto    | Yes      |         |
| name     | String  | Yes      |         |
| price    | Number  | Yes      |         |
| category | String  | No       |         |
| inStock  | Boolean | No       | true    |

## 📦 Endpoints
### MongoDB (NoSQL)
- `POST   /nosql/products`    Create product
- `GET    /nosql/products`    Get all products
- `GET    /nosql/products/:id` Get one product
- `PUT    /nosql/products/:id` Update product
- `DELETE /nosql/products/:id` Delete product

### MySQL (SQL)
- `POST   /sql/products`    Create product
- `GET    /sql/products`    Get all products
- `GET    /sql/products/:id` Get one product
- `PUT    /sql/products/:id` Update product
- `DELETE /sql/products/:id` Delete product

## ⚙️ Setup
1. Clone the repo:
   ```sh
   git clone https://github.com/idrissbado/ProductCRUDChallengeSQLNoSQLEdition.git
   cd ProductCRUDChallengeSQLNoSQLEdition
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file with your MongoDB and MySQL credentials:
   ```env
   MONGO_URI=your_mongodb_uri
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=yourpassword
   MYSQL_DATABASE=productdb
   PORT=3000
   ```
4. For MySQL, run the SQL in `mysql_product_table.sql` to create the Product table.
5. Start the server:
   ```sh
   npm start
   ```

## 🌟 Author
- Idriss Bado

---

> Professional, innovative, and ready for real-world use!
