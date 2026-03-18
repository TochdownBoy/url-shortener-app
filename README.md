# URL Shortener

A simple URL shortener built with Express.js and MongoDB. This application allows you to create shortened URLs, redirect to the original URLs, and track access counts.

## Features

- Create shortened URLs from long URLs
- Redirect to original URLs using short codes
- Track access counts for each shortened URL
- Update short codes
- RESTful API endpoints

## Technologies Used

- **Express.js**: Web framework for Node.js
- **MongoDB**: NoSQL database for storing URLs
- **Mongoose**: ODM for MongoDB
- **nanoid**: For generating unique short codes
- **dotenv**: For environment variable management

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd url-shortener
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the root directory with the following variables:
   ```
   PORT=3000
   DB_URL=mongodb://localhost:27017/url-shortener
   ```
   - `PORT`: The port on which the server will run (default: 3000)
   - `DB_URL`: MongoDB connection string (adjust if using a different MongoDB instance)

4. Ensure MongoDB is running on your system. If using a local MongoDB instance, start it with:
   ```bash
   mongod
   ```

## Running the Application

Start the development server:
```bash
npm start
```

The server will start on the specified port (default: 3000) and connect to the MongoDB database.

## API Endpoints

### Create a Shortened URL
- **POST** `/shorten`
- **Body**: `{ "url": "https://example.com" }`
- **Response**: JSON object with the shortened URL details

### Redirect to Original URL
- **GET** `/shorten/:shortCode`
- Redirects to the original URL and increments the access count

### Update Short Code
- **PUT** `/shorten/:shortCode`
- Updates the short code for the URL

### Delete URL
- **DELETE** `/shorten/:shortCode`
- Deletes the shortened URL

### Get URL Statistics
- **GET** `/shorten/:shortCode/stats`
- Returns statistics for the shortened URL (access count, etc.)

## Project Structure

```
src/
├── index.js          # Main server file
├── routes/
│   └── router.js     # API routes
├── controllers/
│   └── urlControllers.js  # Request handlers
├── services/
│   └── urlServices.js     # Business logic
├── db/
│   └── url.js        # Mongoose model
└── constants/
    ├── consts.js
    └── variables.js
```

## How It Works

1. **Shortening URLs**: When a POST request is made to `/shorten` with a URL, the service generates a unique short code using `nanoid` and stores the original URL and short code in the database.

2. **Redirecting**: When a GET request is made to `/shorten/:shortCode`, the service looks up the short code in the database, increments the access count, and redirects the user to the original URL.

3. **Updating and Deleting**: The PUT and DELETE endpoints allow updating the short code or removing the URL from the database.

## Contributing

Feel free to submit issues and pull requests. For major changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the ISC License.