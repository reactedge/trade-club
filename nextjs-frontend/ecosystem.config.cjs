module.exports = {
    apps: [
        {
            name: "trader-frontend",
            cwd: __dirname,
            script: "pnpm",
            interpreter: "none",
            args: "start",
            env: {
                NODE_ENV: "production",
                PORT: 3005,
                CONTACT_MESSAGE_SERVICE_URL: process.env.CONTACT_MESSAGE_SERVICE_URL ?? "https://contact.reactedge.net/service/send/message",
            },
        },
    ],
};
