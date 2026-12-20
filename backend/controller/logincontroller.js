import loginModle from "../model/loginmodle.js"
import generateToken from "../JWT/jwtGenerator.js"

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({
                message: "Invalid Input"
            })
        }

        const result = await loginModle(email, password)

        if (result.recordset.length === 0) {
            return res.status(404).json({
                message: []
            })
        }
        const [{ id, email: userEmail, userName, role }] = result.recordset
        const token = generateToken(id, userName, role)
        res.status(200).json({
            message: "Login successful",
            token: token,
            user: {
                id: id,
                email: userEmail,
                userName: userName,
                role: role
            }
        })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Server error"
        })
    }
}

export default loginController