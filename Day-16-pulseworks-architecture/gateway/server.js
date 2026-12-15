
import express from "express";
const app = express();
const PORT = 5000;

// Microservice URLs
const USER_SERVICE_URL = "http://localhost:5001";
const TASK_SERVICE_URL = "http://localhost:5002";

// API Gateway health check
app.get("/", (req, res) => {
    res.json({
        message: "PulseWorks API Gateway is running",
        status: "success",
        services: {
            userService: USER_SERVICE_URL,
            taskService: TASK_SERVICE_URL
        }
    });
});

// Reusable proxy function
const proxyRequest = (serviceURL, servicePath, gatewayPath) => {
    return async (req, res) => {
        try {
            // Extract the remaining path and query string
            const suffix = req.originalUrl.slice(gatewayPath.length);

            // Construct the target microservice URL
            const targetURL = `${serviceURL}${servicePath}${suffix}`;

            console.log(`Gateway forwarding ${req.method} ${req.originalUrl}`);
            console.log(`Target service: ${targetURL}`);

            // Collect incoming request body
            const chunks = [];

            for await (const chunk of req) {
                chunks.push(chunk);
            }

            const body = Buffer.concat(chunks);

            // Forward request to the microservice
            const response = await fetch(targetURL, {
                method: req.method,
                headers: {
                    "content-type": req.headers["content-type"] || "application/json"
                },
                body: ["GET", "HEAD"].includes(req.method) ? undefined : body,
                signal: AbortSignal.timeout(10000)
            });

            // Copy response headers
            response.headers.forEach((value, key) => {
                if (
                    ![
                        "connection",
                        "transfer-encoding",
                        "content-encoding",
                        "content-length"
                    ].includes(key.toLowerCase())
                ) {
                    res.setHeader(key, value);
                }
            });

            // Send microservice response to client
            const responseData = Buffer.from(
                await response.arrayBuffer()
            );

            res.status(response.status);

            if (req.method === "HEAD") {
                return res.end();
            }

            res.send(responseData);

        } catch (error) {
            console.error("Gateway Error:", error.message);

            res.status(502).json({
                success: false,
                message: "Microservice is unavailable",
                error: error.message
            });
        }
    };
};

// User Service routing
app.use(
    "/api/users",
    proxyRequest(
        USER_SERVICE_URL,
        "/users",
        "/api/users"
    )
);

// Task Service routing
app.use(
    "/api/tasks",
    proxyRequest(
        TASK_SERVICE_URL,
        "/tasks",
        "/api/tasks"
    )
);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API Gateway route not found"
    });
});

// Start API Gateway
app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
