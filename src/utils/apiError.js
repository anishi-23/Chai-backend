class ApiError extends Error{
constructor(
    statusCode,
    message="Something went wrong",
    error=[],
    statck=""
){
    super(message)
    this.statusCode= statusCode
    this.data=null
    this.message=message
    this.success = false;
    this.errors=errors

    if(statck){
        this.stack=statck
    }else{
        Error.captureStackTrace(this,this.constructore)
    }
}
}
export {ApiError}
// node.js me already ye error class h jisko apierror handle kr rhi hai