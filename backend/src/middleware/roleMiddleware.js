export default function requireRole(...roles) {
  return (request, _response, next) => {
    if (!request.user || !roles.includes(request.user.role)) {
      return next(Object.assign(new Error("You do not have permission to do that."), { status: 403 }));
    }
    next();
  };
}
