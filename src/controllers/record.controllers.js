import ApiError from "../utils/ApiError.js"
import ApiResponse from "../utils/ApiResponse.js"
import asyncHandler from "../utils/asyncHandler.js"
import Record from "../models/record.model.js"
import mongoose from "mongoose"

const createRecord = asyncHandler(async (req, res) => {
    const {amount, type, category, notes, date} = req.body
    if (typeof amount !== "number") {
        throw new ApiError(400, "Amount must be a number");
    }

    if ([type, category, date].some(val => !val || val.trim() === "")) {
        throw new ApiError(400, "Missing required fields");
    }

    const parsedDate = new Date(date)
    if(isNaN(parsedDate.getTime())) 
        throw new ApiError(400, "Invalid date format")

    const allowedTypes = ["income", "expense"]
    if(!allowedTypes.includes(type.toLowerCase()))
        throw new ApiError(400, "Invalid type")

    const record = await Record.create({
        amount,
        type: type.toLowerCase().trim(),
        category: category.toLowerCase().trim(),
        notes: notes || "",
        date: parsedDate,
        owner: req.user._id
    })
    
    return res.status(201).json(new ApiResponse({record}, "Record created successfully"))
})

const deleteRecord = asyncHandler(async (req, res) => {
    const {record_id} = req.params
    const record = await Record.findById(record_id)
    if(!record)
        throw new ApiError(404, "No record found")

    if(record.owner.toString() !== req.user._id.toString())
        throw new ApiError(403, "Not allowed to delete this record")

    await record.deleteOne()
    return res.status(200).json(new ApiResponse({}, "Record deleted successfully"))
})

const getAllRecords = asyncHandler(async (req, res) => {
    if (!req.user) 
        throw new ApiError(401, "Unauthorized")
    if (!["admin", "analyst"].includes(req.user.role))
        throw new ApiError(403, "Not allowed to view the records")

    let {page=1, limit=10, sort} = req.query
    
    page = parseInt(page)
    page = page > 1 ? page : 1
    limit = parseInt(limit)
    limit = (limit > 0 && limit < 15) ? limit : 15
    let skip = (page - 1) * limit
    
    let sortStage = {createdAt: -1}

    if(sort) {
        const allowedField = ["date", "category", "type"]
        const field = sort.startsWith("-") ? sort.slice(1) : sort
        if(allowedField.includes(field)) {
            const order = sort.startsWith("-") ? -1 : 1
            sortStage = {[field]: order}
        }
    }
    
    let matchStage ={}
    if(req.query.mine === "true") 
        matchStage.owner = new mongoose.Types.ObjectId(req.user._id)
    if(req.query.type)
        matchStage.type = req.query.type
    if(req.query.category)
        matchStage.category = req.query.category
    
    const records = await Record.aggregate([
        {
            $match: matchStage
        },
        {
            $facet: {
                data: [
                    {
                        $sort: sortStage
                    },
                    {
                        $skip: skip
                    },
                    {
                        $limit: limit
                    }
                ],
                totalRecords: [
                    {$count: "count"}
                ]
            }
            
        }
    ])
    
    let totalRecordCount = records[0].totalRecords[0]?.count || 0

    return res
        .status(200)
        .json(new ApiResponse({
        totalRecordCount, 
        totalPages: Math.ceil(totalRecordCount/limit), 
        currentPage: page, 
        limit, 
        records: records[0].data }, "Records fetched successfully"))    
})

const getRecordById = asyncHandler(async (req, res) => {
    const {record_id} = req.params
    const record = await Record.findById(record_id)
    if(!record)
        throw new ApiError(404, "No record found")

    return res.status(200).json(new ApiResponse(record, "Record fetched successfully"))
})

const updateRecord = asyncHandler(async (req, res) => {
    const data = {}
    const {record_id} = req.params
    if(!record_id)
        throw new ApiError(400, "Record id not provided")

    const record = await Record.findById(record_id)
    if(!record)
        throw new ApiError(404, "No record found")

    if(record.owner.toString() !== req.user._id.toString())
        throw new ApiError(403, "Not allowed to update this record")
    
    const {amount, type, category, notes, date} = req.body
    if (typeof amount !== "number") {
        throw new ApiError(400, "Amount must be a number");
    }
    if([type, category, date].some(val => !val || val.trim() === ""))
        throw new ApiError(400, "All fields requirde")

    data.amount = amount
    data.type = type
    data.category = category
    data.notes = notes
    data.date = date
    
    const updatedRecord = await Record.findByIdAndUpdate(
        record_id, 
        data,
        {returnDocument: "after", runValidators: true}
    )

    return res.status(200).json(new ApiResponse(updatedRecord, "Record updated successfully"))
})

export {
    createRecord,
    deleteRecord,
    getAllRecords,
    getRecordById,
    updateRecord
}