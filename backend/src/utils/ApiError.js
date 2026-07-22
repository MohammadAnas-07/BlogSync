class ApiError extends Error{
    constructor(statusCode,message){
        super(message)
         
        this.statusCode = statusCode
        this.success = false;
        this.data = null;
        this.errors = []

        Error.captureStackTrace(this,this.constructor)
    }
}

export default ApiError; 