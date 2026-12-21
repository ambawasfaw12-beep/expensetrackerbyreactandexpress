import sql from '../config/databseconnection.js'
import { databaseConnection } from '../config/databseconnection.js'

const expenseModel = async (type, name, amount, UserID) => {

    const pool = await databaseConnection()

    //creating instance of transction
    const transaction = new sql.Transaction(pool)
    let started = false

    try {
        // startign the transaction
        await transaction.begin()
        started = true;

        //inserting in to the first table 
        const categoryResult = await transaction
            .request()
            .input('type', sql.VarChar, type)
            .input('name', sql.VarChar, name)
            .input('userId', sql.Int, UserID)
            .query(`
        INSERT INTO Categories (name, type, userId)
        OUTPUT INSERTED.id, INSERTED.name, INSERTED.type
        VALUES (@name, @type, @userId)
    `)

        const savedCategory = categoryResult.recordset[0]

        // inseting in to the second table
        const expenseResult = await transaction
            .request()
            .input('amount', sql.Decimal(12, 2), amount)
            .input('categoryId', sql.Int, savedCategory.id)
            .input('userId', sql.Int, UserID)
            .query(`
        INSERT INTO Expenses (amount, userId, categoryId)
        OUTPUT INSERTED.id, INSERTED.amount, INSERTED.userId, INSERTED.categoryId
        VALUES (@amount, @userId, @categoryId)
    `)

        const savedExpense = expenseResult.recordset[0]

          // save both insert 
        await transaction.commit()

        return {
            id: savedExpense.id,
            amount: savedExpense.amount,
            userId: savedExpense.userId,
            categoryId: savedExpense.categoryId,
            name: savedCategory.name,
            type: savedCategory.type
        }
    }
    catch (err) {
        // Undo the first insert if the second one fails
        if (transaction && started) {
            try {
                await transaction.rollback();
            }
            catch (rollbackErr) {
                console.log(rollbackErr)
            }
        }
        console.log(err)
        throw err
    }

}

export default expenseModel