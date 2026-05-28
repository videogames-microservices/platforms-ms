# platforms-ms

Microservice for gaming platforms (PS5, Xbox, etc.). Runs on port 3003 via TCP.

Connects to `platforms_db` in MySQL using Sequelize. The entity has a name and a manufacturer field.

## How to run it

```bash
npm install
npm run start:dev
```

Needs MySQL running and the `platforms_db` database created first.
