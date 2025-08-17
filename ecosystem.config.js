module.exports = {
    apps: [
      {
        name: "school-management-system-backend",
        script: "dist/index.ts",
        instances: "max",
        exec_mode: "cluster",
        env: {
          NODE_ENV: "development",
          PORT: 5000,
        },
        env_production: {
          NODE_ENV: "production",
          PORT: 4000,
        },
      },
    ],
  };