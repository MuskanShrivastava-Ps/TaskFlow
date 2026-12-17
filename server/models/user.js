import {Schema,model} from 'mongoose';

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        trim: true, 
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true, 
        lowercase: true,  
    },
    password: {
        required: true,
        type: String,
        select: false
    }
},{timestamps:true});


const User = model("User",userSchema);

export default User;  