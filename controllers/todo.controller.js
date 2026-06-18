import express from 'express';
import todoModels from '../models/todo.models.js';
import mongoose from 'mongoose';
//Post api
export const creatTodo = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title || title.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Title is required"
            })
        }
        const newTodo = await todoModels.create({
            title,
            description
        })
        return res.status(201).json({
            success: true,
            message: "Todo created successfully",
            data: newTodo
        })
    } catch (error) {
        console.log("Error in post", error);
        return res.status(500).json({
            sucess: false,
            message: "Internal server error",
            error: error.message
        });
    }
}

export const getTodo = async (req, res) => {
    try {
        //Query params
        const { search, sort, page = 1, limit = 10 } = req.query;

        const baseQuery = {};

        if (search) {
            baseQuery.description = { $regex: search, $options: "i" } //Need to specify the field on which we want to apply search, here we are applying search on description field
        }
        const sortOptions = {};
        if (sort === "asc") { sortOptions.description = 1 } // here you can specify the field on which you want to apply sorting, here we are applying sorting on description field
        else sortOptions.description = -1

        const skip = (page - 1) * limit;

        const todos = await todoModels.find(baseQuery)
            .sort(sortOptions)
            .skip(skip)
            .limit(limit);

        const totalTodo = await todoModels.countDocuments(baseQuery);
        return res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            data: todos,
            total: totalTodo,
            page: Number(page),
            limit: Number(limit)
        });
    } catch (error) {
        console.log("Error in todo", error);
        return res.status(500).json({
            sucess: false,
            message: "Internal server error",
            error: error.message
        });
    }
}

export const getTodoById = async (req, res) => {
    try {
        const { id } = req.params;
        //validate id base on mongoose
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid todo ID"
            });
        }

        const todo = await todoModels.findById(id);
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Todo fetched successfully",
            data: todo
        });
    } catch (error) {
        console.log("Error in todo", error);
        return res.status(500).json({
            sucess: false,
            message: "Internal server error",
            error: error.message
        });
    }
}

export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, isCompleted } = req.body;

        //validate id base on mongoose
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid todo ID"
            });
        }

        if (!title || title.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Title is required"
            });
        }

        // update todo
        const todo = await todoModels.findByIdAndUpdate(id, { title, description, isCompleted }, { new: true, runValidators: true });
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Todo updated successfully",
            data: todo
        })


    } catch (error) {
        console.log("Error in todo", error);
        return res.status(500).json({
            sucess: false,
            message: "Internal server error",
            error: error.message
        });
    }
}


export const patchTodo = async (req, res) => {
 try {
      const { id } = req.params;

       if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid todo ID"
            });
        }

        const todo = await todoModels.findById(id)
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        todo.isCompleted = !todo.isCompleted;
        await todo.save();

        return res.status(200).json({
            success: true,
            message: "Todo status updated successfully",
            data: todo
        });
 } catch (error) {
     console.log("Error in todo", error);
        return res.status(500).json({
            sucess: false,
            message: "Internal server error",
            error: error.message
        });
 }
}