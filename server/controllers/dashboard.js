import taskModel from '../models/tasks.js';

const getDashboardData = async (req, res, next) => {
    try {
        const owner = req.user._id;

        const startOfToday = new Date();
        startOfToday.setUTCHours(0, 0, 0, 0);

        const endOfToday = new Date();
        endOfToday.setUTCHours(23, 59, 59, 999);

        const endOfWeek = new Date(startOfToday);
        endOfWeek.setUTCDate(endOfWeek.getUTCDate() + 7);

        const [total, done, pending, overdue, todays, week] = await Promise.all([
            taskModel.countDocuments({ owner }),
            taskModel.countDocuments({ owner, status: "done" }),
            taskModel.countDocuments({ owner, status: { $ne: "done" } }),
            taskModel.countDocuments({ owner, status: { $ne: "done" }, dueDate: { $lt: startOfToday } }),
            taskModel.countDocuments({ owner, status: { $ne: "done" }, dueDate: { $gte: startOfToday, $lte: endOfToday } }),
            taskModel.countDocuments({ owner, status: { $ne: "done" }, dueDate: { $gte: startOfToday, $lt: endOfWeek } }),
        ]);

        return res.status(200).json({
            success: true,
            message: "Tasks found",
            total,
            done,
            pending,
            overdue,
            todays,
            week
        });
    }
    catch (error) {
        next(error);
    }
}

export default getDashboardData;