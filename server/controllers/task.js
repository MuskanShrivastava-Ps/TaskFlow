import mongoose from 'mongoose';
import taskModel from '../models/tasks.js';
import projectModel from '../models/project.js';

const allowedStatus = ["todo", "in-progress", "done"];
const allowedPriority = ["low", "medium", "high"];

export const GetTasks = async (req, res, next) => {
    try {

        const {
            status,
            priority,
            projectId,
            search,
            sort,
            startDate,
            endDate
        } = req.query;

        if (status && !allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        if (priority && !allowedPriority.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority"
            });
        }

        if (projectId && !mongoose.isValidObjectId(projectId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project id"
            });
        }

        if (search && typeof search !== "string") {
            return res.status(400).json({
                success: false,
                message: "Invalid search"
            });
        }

        if (startDate && isNaN(Date.parse(startDate))) {
            return res.status(400).json({
                success: false,
                message: "Invalid start date"
            });
        }

        if (endDate && isNaN(Date.parse(endDate))) {
            return res.status(400).json({
                success: false,
                message: "Invalid end date"
            });
        }

        if (startDate && endDate && startDate > endDate) {
            return res.status(400).json({
                success: false,
                message: "Start date cannot be after end date"
            });
        }

        const filter = { owner: req.user._id };

        if (status) {
            filter.status = status;
        }

        if (priority) {
            filter.priority = priority;
        }

        if (projectId) {
            filter.project = projectId;
        }

        if (search) {
            filter.title = { $regex: search, $options: "i" };
        }

        if (startDate || endDate) {
            filter.dueDate = {};

            if (startDate) {
                filter.dueDate.$gte = new Date(`${startDate}T00:00:00.000Z`);
            }

            if (endDate) {
                const nextDay = new Date(`${endDate}T00:00:00.000Z`);
                nextDay.setUTCDate(nextDay.getUTCDate() + 1);

                filter.dueDate.$lt = nextDay;
            }
        }


        const tasks = await taskModel.find(filter);

        const priorityRank = {
            low: 1,
            medium: 2,
            high: 3
        };

        const sortOptions = {
            'created-newest': (a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt),

            'created-oldest': (a, b) =>
                new Date(a.createdAt) - new Date(b.createdAt),

            'due-asc': (a, b) => {
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;

                return new Date(a.dueDate) - new Date(b.dueDate);
            },

            'due-desc': (a, b) => {
                if (!a.dueDate) return 1;
                if (!b.dueDate) return -1;

                return new Date(b.dueDate) - new Date(a.dueDate);
            },

            'priority-high': (a, b) =>
                priorityRank[b.priority] - priorityRank[a.priority],

            'priority-low': (a, b) =>
                priorityRank[a.priority] - priorityRank[b.priority]
        };

        const sortTasks = sortOptions[sort] || sortOptions['created-newest'];

        tasks.sort(sortTasks);

        return res.status(200).json({
            success: true,
            message: "All tasks",
            tasks
        });
    }
    catch (error) {
        next(error);
    }
}


export const createTask = async (req, res, next) => {
    try {
        const { title, description, status, priority, dueDate, project } = req.body;

        if (!title || !project) {
            return res.status(400).json({
                success: false,
                message: "Title and project are required"
            });
        }

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Invalid title"
            });
        }

        if (title.length > 150) {
            return res.status(400).json({
                success: false,
                message: "Title is too long"
            });
        }

        if (description !== undefined && (typeof description !== "string" || description.length > 1000)) {
            return res.status(400).json({
                success: false,
                message: "Invalid description"
            });
        }

        if (status && !allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        if (priority && !allowedPriority.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority"
            });
        }

        if (dueDate && isNaN(new Date(dueDate))) {
            return res.status(400).json({
                success: false,
                message: "Invalid due date"
            });
        }

        if (!mongoose.isValidObjectId(project)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project id"
            });
        }

        const isValidProject = await projectModel.findOne({ _id: project, owner: req.user._id });

        if (!isValidProject) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const task = await taskModel.create({
            title,
            description,
            status,
            priority,
            dueDate,
            owner: req.user._id,
            project,
        });

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });
    }
    catch (error) {
        next(error);
    }
}

export const updateTask = async (req, res, next) => {
    try {
        const { title, description, status, priority, dueDate, project } = req.body;

        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task id"
            });
        }

        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Title and project are required"
            });
        }

        if (typeof title !== "string" || !title.trim() || title.length > 150) {
            return res.status(400).json({
                success: false,
                message: "Invalid title"
            });
        }

        if (description !== undefined && (typeof description !== "string" || description.length > 1000)) {
            return res.status(400).json({
                success: false,
                message: "Invalid description"
            });
        }

        if (status && !allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        if (priority && !allowedPriority.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority"
            });
        }

        if (dueDate && isNaN(new Date(dueDate))) {
            return res.status(400).json({
                success: false,
                message: "Invalid due date"
            });
        }

        if (!project || !mongoose.isValidObjectId(project)) {
            return res.status(400).json({
                success: false,
                message: 'Valid project is required'
            });
        }

        const existingProject = await projectModel.findOne({
            _id: project,
            owner: req.user._id
        });

        if (!existingProject){
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        const task = await taskModel.findOneAndUpdate(
            { _id: id, owner: req.user._id },
            {
                title,
                description,
                status,
                priority,
                dueDate,
                project
            },
            {
                new: true, runValidators: true
            }
        );

        if (!task){
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });
    }
    catch (error) {
        next(error);
    }
};


export const modifyTask = async (req, res, next) => {
    try {
        const id = req.params.id;
        const updatedFields = ["title", "description", "status", "priority", "dueDate", "project"];
        const update = {};

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task id"
            });
        }

        for (const field of updatedFields) {
            if (req.body[field] !== undefined) {
                update[field] = req.body[field];
            }
        }

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields to update"
            });
        }

        if (update.title !== undefined && (typeof update.title !== "string" || !update.title.trim() || update.title.length > 150)) {
            return res.status(400).json({
                success: false,
                message: "Invalid title"
            });
        }

        if (update.description !== undefined && (typeof update.description !== "string" || update.description.length > 1000)) {
            return res.status(400).json({
                success: false,
                message: "Invalid description"
            });
        }

        if (update.status !== undefined && !allowedStatus.includes(update.status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        if (update.priority !== undefined && !allowedPriority.includes(update.priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority"
            });
        }

        if (update.dueDate && isNaN(new Date(update.dueDate))) {
            return res.status(400).json({
                success: false,
                message: "Invalid due date"
            });
        }

        if (!project || !mongoose.isValidObjectId(project)) {
            return res.status(400).json({
                success: false,
                message: 'Valid project is required'
            });
        }

        const existingProject = await projectModel.findOne({
            _id: project,
            owner: req.user._id
        });

        if (!existingProject) {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }

        const task = await taskModel.findOneAndUpdate({
            _id: id, owner: req.user._id
        },
            update,
            { returnDocument: 'after', runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    }
    catch (error) {
        next(error);
    }
};

export const updateTaskStatus = async (req, res, next) => {
    try {
        const id = req.params.id;
        const { status } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task id"
            });
        }

        if (!status || !allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Valid status is required"
            });
        }

        const task = await taskModel.findOneAndUpdate(
            { _id: id, owner: req.user._id },
            { status },
            { returnDocument: 'after', runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task status updated successfully",
            task
        });
    }
    catch (error) {
        next(error);
    }
};

export const deleteTask = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task id"
            });
        }

        const task = await taskModel.findOneAndDelete({ _id: id, owner: req.user._id });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            task
        });
    }
    catch (error) {
        next(error);
    }
};



