module.exports = {
  apps: [
    {
      name: "traders-contact-api",
      cwd: "/var/www/traders/contact-api",
      script: "src/index.ts",
      interpreter: "node",
      node_args: "--import tsx",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
