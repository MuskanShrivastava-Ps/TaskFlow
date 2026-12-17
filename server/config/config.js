import dotenv from 'dotenv'

dotenv.config();

const config = {
    PORT : process.env.PORT,
    MONGO_URL: process.env.MONGO_URL,
    SECRET: process.env.SECRET,
    CLIENT_URL: process.env.CLIENT_URL,
}

export default config;

