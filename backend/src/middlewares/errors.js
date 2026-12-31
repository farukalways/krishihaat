export function notFound(_req, res) {
  res.status(404).json({ error: { code: "NOT_FOUND", message: "Route not found." } });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  console.error(err);
  res.status(err.status || 500).json({
    error: { code: err.code || "SERVER_ERROR", message: err.status ? err.message : "Something went wrong on the server." },
  });
}
