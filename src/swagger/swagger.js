const swaggerJsDoc = require("swagger-jsdoc");

const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Backend API Project",
            version: "1.0.0",
            description: "Portfolio-ready Node.js backend with auth and roles"
        },
        servers: [
            {
                url: "http://localhost:3000"
            }
        ],
           // 🔐 ADD THIS SECTION
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        },

        // 🔐 APPLY GLOBAL SECURITY (optional but recommended)
        security: [
            {
                bearerAuth: []
            }
        ]
    },
    apis: ["./src/routes/*.js"]
};

module.exports = swaggerJsDoc(swaggerOptions);