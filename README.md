# Gateway consumer node

## Overview

The `gateway-consumer-node` service acts as the gateway, exposing the endpoints of all the services deployed within a cluster. It is responsible for routing requests to the appropriate backend services, ensuring smooth communication between them. This service is written in Node.js and is designed to handle high-throughput traffic while maintaining efficient performance.

---

## Installation Guide

### Step 1: Clone the Repository

Clone the repository to your local machine:

git clone https://github.com/Samudai/gateway-consumer-node.git

### Step 2: Set Up Environment Variables
To configure the environment variables, set up the .envrc file as outlined in the [master README.md](https://github.com/Samudai/gateway-consumer-node/blob/develop/MasterReadme.md). This ensures that all necessary environment variables are properly loaded.

### Step 3: Install Dependencies
Install the required Node.js packages by running:

npm install

### Step 4: Start the Service
To start the service, simply run the executable file located in the root directory:

./run
