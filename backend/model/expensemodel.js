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
        INSERT INTO Categories(name, type, userId)
        OUTPUT INSERTED.id
        VALUES (
        @name,
        @type,
        @userId
            )`)

        const categoryID = categoryResult.recordset[0].id

        // inseting in to the second table
        const expenseData = await transaction
            .request()
            .input('amount', sql.Decimal(12, 2), amount)
            .input('categoryId', sql.Int, categoryID)
            .input('userId', sql.Int, UserID)
            .query(`
            INSERT INTO Expenses(amount, userId, categoryId)
            VALUES (
            @amount,
            @userId,
            @categoryId
            )`)

        // save both insert 
        await transaction.commit()

        return expenseData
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