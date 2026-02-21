class ApiError extends Error{
    constructor(msg,statuscode){
        super(msg);
        this.statuscode=statuscode
        this.status=`${statuscode} `.startsWith('4')?'fail':'error'
        this.isOperational=true;
    }

}
module.exports=ApiError;