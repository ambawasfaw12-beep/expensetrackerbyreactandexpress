import sql, {databaseConnection} from "../config/databseconnection.js";

export const getAllExpensesDB = async (UserID) => {

    const pool = await databaseConnection()

    const request = new sql.Request(pool)

    try {
        return await request
            .input('userId', sql.Int, UserID)
            .query(`
        
            SELECT userName, name, type, amount FROM Users
            INNER JOIN Categories
            ON Categories.userId = Users.id
            INNER JOIN Expenses
            ON Expenses.categoryId = Categories.id
            WHERE Users.ID = @userId
        `)
    }
    catch (err) {
        throw err
    }
}