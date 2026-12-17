import express from 'express';
import config from './config/config.js';
import mongoose from 'mongoose';
import UserRoute from './routes/user.js';
import ProjectRoute from './routes/project.js';
import TaskRoute from './routes/task.js';
import errorHandler from './middleware/error.js';
import dashboardRoute from './routes/dashboard.js';
import cors from 'cors';

const app = express();
app.use(express.json());
console.log(config.CLIENT_URL);
app.use(cors({
    origin: config.CLIENT_URL
}));

try{
    await mongoose.connect(config.MONGO_URL);
    console.log("MongoDb is connected");
}
catch(error){
    console.log("Error",error.message);
    process.exit(1);
}

app.use('/api/auth',UserRoute);
app.use('/api/projects', ProjectRoute);
app.use('/api/tasks',TaskRoute);
app.use('/api/dashboard', dashboardRoute);


app.use(errorHandler);


app.listen(config.PORT, () => {console.log(`Server is Running at PORT ${config.PORT}`)});   