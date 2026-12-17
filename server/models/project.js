import {Schema, model} from 'mongoose';

const projectSchema = new Schema({
    name:{
        type: String,
        required: [true, "Project name is required"],
        trim: true,
    },
    description:{
        type: String,
        trim: true,
    },
    color:{
        type: String,
        default: "#3b82f6",
    },
    owner:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    }
},{timestamps:true});


const Project = model("Project", projectSchema);

export default Project;    