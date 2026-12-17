const logger = (req, res, next) => {
    try {
        console.log(req.method + " "+ req.url + " " + new Date())
        next()
    }
    catch (err) {
        console.log(err)
    }
}

export default logger