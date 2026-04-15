// operationalllllll errorrrrs (eror that i can predict)
class ApiError extends Error{
    constructor (message,statuscode){
        super(message);
        this.statuscode = statuscode;
        this.status = `${statuscode}`.startsWith(4) ? `fail` : `error`;
        this.isOperational = true;
    }
}

module.exports = ApiError;