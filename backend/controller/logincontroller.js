import loginModle from "../model/loginmodle.js"

const loginController = async (req, res) => {
    try {
        const {email, password} = req.body
        if (!email || !password) {
            return res.json({
                message: "Invalid Input"
            })
        }

        const result = await loginModle(email, password)

        if (result.recordset.length === 0) {
            return res.json({
                message: []
            })
        }

        return res.json({
            message: result.recordset
        })

    }
    catch (err) {
        console.log(err)
        return res.json({
            message: "Server error"
        })
    }
}

export default loginController