# Master Readme

## Overview

# Samudai Points Project

This Master Readme provides comprehensive instructions for setting up and running the Samudai Points project. It covers all the essential steps, from cloning the repositories to starting the services, ensuring a smooth setup process for developers and users alike.

## Overview

The Samudai Points project consists of multiple services that work together to create a robust and feature-rich platform for managing and tracking points. This guide will help you get the entire Samudai Points ecosystem up and running on your local machine.

## Services Architecture

Below is a flowchart illustrating the architecture and logic flow of all the services in the Samudai Points project:

![Samudai Points Project Architecture]!(htt![Blank diagram](https://github.com/user-attachments/assets/f79207b2-e58a-4350-aa4f-deb338b3bab5)



This diagram provides a visual representation of how the different services interact and the overall flow of data and logic within the system.

## Services

The following services are part of the Samudai Points project:

1. [[gateway-consumer-node](./gateway-consumer-node/README.md)](https://github.com/Samudai/gateway-consumer-node/blob/develop/README.md)
2. [[webhook-samudai](./webhook-samudai/README.md)](https://github.com/Samudai/webhook-samudai/blob/develop/README.md)
3. [[gateway-external](./gateway-external/README.md)](https://github.com/Samudai/gateway-external/blob/develop/README.md)
4. [[service-points](./service-points/README.md)](https://github.com/Samudai/service-point/blob/develop/README.md)
5. [[service-discord](./service-discord/README.md)](https://github.com/Samudai/service-discord/blob/develop/README.md)
6. [[service-x](./service-x/README.md)](https://github.com/Samudai/service-x/blob/develop/README.md)
7. [[cron-service](./cron-service/README.md)](https://github.com/Samudai/cron-service/blob/develop/README.md)

Each service has its own README file with specific instructions for setup and operation. Click on the service name to view its dedicated README.

## General Setup

Before setting up individual services, follow these general steps:

1. Clone all the service repositories into a common directory.
2. Set up a `.envrc` file in the root directory where all services are located.
3. Add the following environment variables to the `.envrc` file:

   ```
   export DATABASE_URL_LOCAL_POINT="postgres db url with the appropriate tables and schema"
   export MONGO_URL_LOCAL_PLUGIN="mongo db url"
   export SERVICE_POINT="http://localhost:4001"
   export SERVICE_DISCORD="http://localhost:4002"
   export SERVICE_X="http://localhost:4003"
   export GATEWAY_EXTERNAL="http://localhost:4000"
   export GATEWAY_CONSUMER="http://localhost:5001"
   # Discord Bot
   export BOT_TOKEN=A valid discord bot token
   export APP_ID=A valid discord bot token
   export DISCORD_CLIENT_ID=discord client id
   export DISCORD_CLIENT_SECRET=discord client secret
   #Telegram Bot
   export BOT_ID=A valid telegram bot id.
   ```

   Replace the placeholder values with your actual configuration details.

4. Use a tool like `direnv` to automatically load these environment variables when you enter the project directory.

## Setting Up Individual Services

For each service:

1. Navigate to the service's directory.
2. Refer to the service's README file for specific setup instructions.
3. Install dependencies (usually done with `npm install`).
4. Set up any service-specific environment variables as specified in the service's README.

## Running the Samudai Points Project

To get the entire Samudai Points project running:

1. Ensure the `.envrc` file is properly set up and loaded.
2. Follow the individual setup instructions in each service's README.
3. Start each service in the order listed in the Services section above.
4. Ensure all services are running without errors.

For detailed information on how to start and manage each service, please refer to the individual README files linked above.

## Troubleshooting

If you encounter any issues while setting up or running the services, please check the following:

1. Ensure the `.envrc` file is properly set up and the environment variables are correctly loaded.
2. Verify that all dependencies are installed and up to date for each service.
3. Check the logs of each service for any error messages.
4. Consult the individual service README files for service-specific troubleshooting steps.

By following this guide and the individual service instructions, you'll have a fully functional Samudai Points system running on your local machine, ready for development, testing, or exploration.
