import expenseModel from "../model/expensemodel.js"

const expenseConroller = async (req, res) => {

    try {
        const { type, name, amount } = req.body
        const UserID = res.user.id

        if (!type || !name || !amount) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            })
        }
        const result = await expenseModel(type, name, amount, UserID)
    }
    catch (err) {

    }
}

export default expenseConroller