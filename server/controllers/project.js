import mongoose from 'mongoose';
import projectModel from '../models/project.js';
import taskModel from '../models/tasks.js';

const colorRegex = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export const CreateProject = async (req, res, next) => {
    try {
        const { name, description, color } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Name is required"
            })
        }

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Invalid name"
            });
        }

        if (name.length > 100) {
            return res.status(400).json({
                success: false,
                message: "Name is too long"
            });
        }

        if (description !== undefined && typeof description !== "string") {
            return res.status(400).json({
                success: false,
                message: "Invalid description"
            });
        }

        if (color !== undefined && (typeof color !== "string" || !colorRegex.test(color))) {
            return res.status(400).json({
                success: false,
                message: "Invalid color"
            });
        }

        const project = await projectModel.create({
            name,
            description,
            color,
            owner: req.user._id,
        });

        return res.status(201).json({
            success: true,
            message: "Project is created successfully",
            project
        });
    }
    catch (error) {
        next(error);
    }
}

export const GetAllProjects = async (req, res, next) => {
    try {
        const owner = req.user._id;

        const projects = await projectModel.find({ owner });

        return res.status(200).json({
            success: true,
            projects
        })
    }
    catch (error) {
        next(error);
    }
}


export const getById = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project id"
            });
        }

        const project = await projectModel.findOne({ _id: id, owner: req.user._id });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            project
        });
    }
    catch (error) {
        next(error);
    }
}

export const updateById = async (req, res, next) => {
    try {
        const id = req.params.id;

        const { name, description, color } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project id"
            });
        }

        if (name !== undefined && (typeof name !== "string" || !name.trim() || name.length > 100)) {
            return res.status(400).json({
                success: false,
                message: "Invalid name"
            });
        }

        if (description !== undefined && typeof description !== "string") {
            return res.status(400).json({
                success: false,
                message: "Invalid description"
            });
        }

        if (color !== undefined && (typeof color !== "string" || !colorRegex.test(color))) {
            return res.status(400).json({
                success: false,
                message: "Invalid color"
            });
        }

        const project = await projectModel.findOneAndUpdate(
            { _id: id, owner: req.user._id },
            {
                name,
                description,
                color
            },
            { new: true, runValidators: true }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            project
        });
    }
    catch (error) {
        next(error);
    }
}

export const deleteById = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid project id"
            });
        }

        const project = await projectModel.findOneAndDelete({ _id: id, owner: req.user._id });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const result = await taskModel.deleteMany({ project: id, owner: req.user._id });

        return res.status(200).json({
            success: true,
            message: "Project deleted successfully",
            project,
            deletedTask: result.deletedCount,
        });
    }
    catch (error) {
        next(error);
    }
}  

