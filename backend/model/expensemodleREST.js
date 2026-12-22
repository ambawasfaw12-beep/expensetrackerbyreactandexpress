import sql, { databaseConnection } from "../config/databseconnection.js";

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

export const getExpensName = async (UserID, name) => {
    const pool = await databaseConnection()
    const request = new sql.Request(pool)

    return await request
        .input('userId', sql.Int, UserID)
        .input('name', sql.VarChar, name)
        .query(`
       
        SELECT name, type, amount FROM Categories
        INNER JOIN Expenses
        ON Categories.id = Expenses.categoryId 
        WHERE Categories.userId = @userId AND Categories.name = @name

        `)

}

export const getExpenseID = async (UserID, id) => {

    const pool = await databaseConnection()
    const request = new sql.Request(pool)

    return await request
        .input('userId', sql.Int, UserID)
        .input('id', sql.VarChar, id)
        .query(`
       
        SELECT name, type, amount FROM Categories
        INNER JOIN Expenses
        ON Categories.id = Expenses.categoryId 
        WHERE Categories.userId = @userId AND Expenses.id = @id

        `)

}