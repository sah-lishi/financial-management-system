import Record from "../models/record.model.js"
import ApiResponse from "../utils/ApiResponse.js"
import asyncHandler from "../utils/asyncHandler.js"
import getMatchStage from "../utils/getMatchStage.js"

const getSummary = asyncHandler(async(req, res) => {
    const matchStage = getMatchStage(req)
    
    const summary = await Record.aggregate([
        {
            $match: matchStage
        },
        {
            $group: {
                _id: "$type",
                total: {$sum: "$amount"}
            }
        }
    ])

    let income = 0
    let expense = 0
    summary.forEach(item => {
        if(item._id === "income") income = item.total
        if(item._id === "expense") expense = item.total
    })

    return res.status(200)
        .json(new ApiResponse(
            {
                totalIncome: income, 
                totalExpense: expense, 
                netBalance: income-expense
            }, 
            "Records Summary fetched successfully"
        )
    )
})

const getCategoryWiseSummary = asyncHandler(async(req, res) => {
    const matchStage = getMatchStage(req)

    const categorySummary = await Record.aggregate([
        {
            $match: matchStage
        },
        {
            $group: {
                _id: "$category",
                total: {$sum: "$amount"}
            }
        },
        {
            $project: {
                _id: 0,
                category: "$_id",
                total: 1
            }
        }
    ])

    return res
        .status(200)
        .json(new ApiResponse(
            categorySummary, 
            "Category-wise Summary fetched successfully"
        )
    )
})

const getRecentActivity = asyncHandler(async(req, res) => {
    const matchStage = getMatchStage(req)

    const records = await Record.find({owner: matchStage}).sort({date: -1}).limit(5)

    return res
        .status(200)
        .json(
            new ApiResponse(records, "Recent records fetched successfully")
        );
})

const getMonthlyTrends = asyncHandler(async(req, res) => {
    const matchStage = getMatchStage(req)

    const records  = await Record.aggregate([
        { 
            $match: {owner: matchStage}
        },
        {
            $group: {
                _id: { $month: "$date"},
                income: { $sum: { $cond: [{ $eq: ["$type", "income"]}, "$amount", 0]}},
                expense: { $sum: { $cond: [{ $eq: ["$type", "expense"]}, "$amount", 0]}}
            }
        },
        {
            $project: {
                _id: 0,
                month: "$_id",
                income: 1,
                expense: 1
            }
        },
        { $sort: {"month": 1}}
    ])

    return res.status(200).json(new ApiResponse(records, "Monthly trends fetched successfully"))
})

export {
    getSummary,
    getCategoryWiseSummary,
    getRecentActivity,
    getMonthlyTrends
}