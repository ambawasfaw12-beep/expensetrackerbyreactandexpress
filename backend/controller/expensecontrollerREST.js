import { getAllExpensesDB } from "../model/expensemodleREST.js"
import { getExpensName } from "../model/expensemodleREST.js"
import { getExpenseID } from "../model/expensemodleREST.js"
import { updateExpenseDB } from "../model/expensemodleREST.js"

export const getAllExpenses = async (req, res) => {

    try {
        const UserID = req.user.id

        const result = await getAllExpensesDB(UserID)

        return res.status(200).json({
            message: "User Expense have servered",
            data: result.recordset
        })

    }
    catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Failed to load expense"
        })
    }
}

export const getExpenseByName = async (req, res) => {

    const UserID = req.user.id
    const name = req.query.name

    try {
        const result = await getExpensName(UserID, name)
        return res.status(200).json({
            message: "User Expense By name has served",
            data: result.recordset
        })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Failed to load expense"
        })
    }
}

export const getExpenseByID = async (req, res) => {
    const UserID = req.user.id
    const expenseID = req.params.id

    try {
        const result = await getExpenseID(UserID, expenseID)
        res.status(200).json({
            data: result.recordset
        })

    }
    catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Failed to load expense"
        })
    }
}

export const updateExpense = async (req, res) => {
    const UserID = req.user.id
    const expenseID = req.query.id
    const { type, name, amount } = req.body

    try {
        const result = await updateExpenseDB(UserID, expenseID, type, name, amount)

        if(!result){
            res.status(404).json({
                message: "Expense not found",
                data: [ ]
            })
        }

        res.status(200).json({
            message: "updated successfully",
            data: result
        })
    }
    catch (err) {

    }
}

export const deleteExpense = async (req, res) => {
    const UserID = req.user.id
    const expenseID = req.query.id

    try {

    }
    catch (err) {

    }
}