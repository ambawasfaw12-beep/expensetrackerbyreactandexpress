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

export const updateExpenseDB = async (UserID, id, type, name, amount) => {

    const pool = await databaseConnection()
    const transaction = new sql.Transaction(pool)
    let started = false;

    try {
        await transaction.begin()
        started = true

        const categoryResultUpdate = await transaction
            .request()
            .input('type', sql.VarChar, type)
            .input('name', sql.VarChar, name)
            .input('userId', sql.Int, UserID)
            .query(`
                
                UPDATE Categories
                SET type = @type,
                    name = @name
                WHERE userId = @userId
                `)

        if (categoryResultUpdate.rowsAffected[0] === 0) {
            throw new Error("Category not found")
        }

        const expenseResultUpdate = await transaction
            .request()
            .input('amount', sql.Decimal(12, 2), amount)
            .input('categoryId', sql.Int, categoryResultUpdate.rowsAffected[0].id)
            .input('userId', sql.Int, UserID)
            .input('id', sql.Int, id)
            .query(`
                
                UPDATE Categories
                SET type = @type,
                    name = @name
                WHERE userId = @userId AND id = @id AND categoryId = @categoryId
                `)
        if (expenseResultUpdate.rowsAffected[0] === 0) {
            throw new Error("Expense not found");
        }
        await transaction.commit()

        return {
            id: expenseResultUpdate.id,
            amount: expenseResultUpdate.amount,
            userId: expenseResultUpdate.userId,
            categoryId: expenseResultUpdate.categoryId,
            name: expenseResultUpdate.name,
            type: expenseResultUpdate.type
        }
    }

    catch (err) {
        console.log(err)
    }
}