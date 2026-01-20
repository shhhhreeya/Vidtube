const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.withResolvers(requestHandler(req,res,next)).catch((err) => next(err))
    }
}

export {asyncHandler}