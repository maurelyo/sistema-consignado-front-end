module.exports = function() {

    const envObj = require(this.resourcePath);

    let mergedObj = {
        ...envObj["default"],
        ...envObj[process.env.APPLICATION_ENV]
    };

    return `module.exports = ${JSON.stringify(mergedObj)}`;
};