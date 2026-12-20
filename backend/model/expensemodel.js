import sql from '../config/databseconnection.js'
import { databaseConnection } from '../config/databseconnection.js'

const expenseModel = async (type, name, amount) => {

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
            .query(`
        INSERT INTO Categories(name, type)
        OUTPUT INSERTED.id
        VALUES (
        @name,
        @type
            )`)

        const categoryID = categoryResult.recordset[0].id

        // inseting in to the second table
        const expenseData = await transaction
            .request()
            .input('amount', sql.Decimal(12, 2), amount)
            .input('categoryId', sql.Int, categoryID)
            .query(`
            
            INSERT INTO Expenses(amount, categoryId)
            VALUES (
            @amount,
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