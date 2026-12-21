import { getAllExpensesDB } from "../model/expensemodleREST.js"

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
