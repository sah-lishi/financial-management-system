import swaggerJSDoc from "swagger-jsdoc";

const options = { 
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Financial Data Service",
            version: "1.0.0",
            description: "REST API for financial data service platform."
        },
        servers: [
            {
                url: "http://localhost:8000/api/v1",
                description: "Development server",
            }
        ],
        components: {
            securitySchemes: {
                cookieAuth: {
                    type: "apiKey",
                    in: "cookie",
                    name: "accessToken"
                }
            }
        }
    },
    apis: ["./src/routes/*.js", "./src/docs/*.js"]
}

const swaggerSpec = swaggerJSDoc(options)

export default swaggerSpec