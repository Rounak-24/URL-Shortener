class ApiError extends Error{
    constructor(
        statusCode,
        message = `Error happened in ApiError`,
        errors = [],
        stack = ""
    ){
        super()
        this.statusCode = statusCode
        this.message = message || ""
        this.data = null
        this.success = false
        this.errors = errors
    }
}

export {ApiError}