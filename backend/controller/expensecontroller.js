import expenseModel from "../model/expensemodel.js"

const expenseConroller = async (req, res) => {

    try {
        const { type, name, amount } = req.body
        const UserID = req.user.id

        if (!type || !name || !amount) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            })
        }
        const result = await expenseModel(type, name, amount, UserID)

        return res.status(201).json({
            message: "Expense added successfully",
            rowsAffected: result.rowsAffected
        })
    }
    catch (err) {
        console.error(err)
        return res.status(500).json({
            message: "Failed to add expense",
            error: err.message
        })
    }
}

export default expenseConroller