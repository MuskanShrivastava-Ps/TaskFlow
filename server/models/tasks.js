import {Schema,model} from 'mongoose';

const taskSchema = new Schema({
    title: {
        type: String,
        required: [true,"Title must be required"],
        trim: true,
        maxlength: 150,
    },
    description: {
        type: String,
        trim: true,
        maxlength: 1000,
    },
    status: {
        type: String,
        enum: ["todo","in-progress","done"],
        default: "todo",
    },
    priority: {
        type: String,
        enum: ["low","medium","high"],
        default: "low",
    },
    dueDate: {
        type: Date,
    },  
    project: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: [true,"ProjectId should be required"],
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User is required"],
    },

},{timestamps:true});

taskSchema.index({owner: 1, project: 1});
taskSchema.index({ owner: 1, status: 1, dueDate: 1});

const Task = model("Task",taskSchema);

export default Task;   