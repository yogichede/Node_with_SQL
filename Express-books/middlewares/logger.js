const fs = require('node:fs')

exports.loggerMiddleware = function(req, res, next) {
    const log = `\n[${Date.now}] ${req.method} ${req.path}`;
    fs.appendFilesync('log.tsx', log, 'utf-8');
    next()
}