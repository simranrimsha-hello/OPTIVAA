# OPTIVAA Project

## Overview

OPTIVAA is a next-generation patient engagement, automation, and growth platform built exclusively for dental clinics. This project aims to streamline patient communication, scheduling, and clinic management through intelligent automation.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Project Structure](#project-structure)
3. [Technologies Used](#technologies-used)
4. [Setup Instructions](#setup-instructions)
5. [Usage](#usage)
6. [Contributing](#contributing)
7. [License](#license)

## Getting Started

To get started with the OPTIVAA project, follow the setup instructions below.

## Project Structure

The project is organized as follows:

```
optivaa
├── src
│   ├── app
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components
│   │   └── Header.tsx
│   ├── lib
│   │   ├── supabase.ts
│   │   ├── twilio.ts
│   │   └── inngest.ts
│   ├── pages
│   │   └── api
│   │       ├── webhooks
│   │       │   └── sms.ts
│   │       └── auth.ts
│   ├── styles
│   │   └── globals.css
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
├── next.config.js
├── .env.example
└── README.md
```

## Technologies Used

- **Next.js**: A React framework for building server-rendered applications.
- **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.
- **Supabase**: An open-source Firebase alternative for database interactions.
- **Twilio**: A cloud communications platform for SMS and voice services.
- **Inngest**: A serverless job scheduling platform.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd optivaa
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file from the `.env.example` template and fill in the required environment variables.

4. Run the development server:
   ```
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000` to view the application.

## Usage

Once the application is running, you can interact with the patient engagement features, manage appointments, and send SMS notifications through the integrated platforms.

## Contributing

Contributions are welcome! Please follow the standard Git workflow for submitting pull requests.

## License

This project is licensed under the MIT License. See the LICENSE file for details.