# Deligo Lite

## Project Overview
Deligo Lite is a food order and ride-sharing platform where users can explore nearby restaurants, order food, add items to a cart, view order confirmations with details, and book rides from one location to another. The platform provides a seamless experience for both food ordering and ride-sharing services.

## Setup Instructions
1. **Clone the Repository**:
   ```bash
   git clone https://github.com/mohibbullah272/deligo-lite-client.git
   cd deligo-lite-client
   ```

2. **Install Dependencies**:
   Ensure you have Node.js installed, then run:
   ```bash
   npm install
   ```

3. **Environment Variables**:
   Create a `.env.local` file in the root directory and add the necessary environment variables (e.g., API keys, NextAuth configuration, JWT secret). Example:
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_jwt_secret
   API_URL=https://api.deligo-lite.com
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser to view the application.

5. **Build for Production**:
   ```bash
   npm run build
   npm run start
   ```

## Technologies Used
- **React**: Frontend library for building user interfaces.
- **Next.js**: React framework for server-side rendering and static site generation.
- **TypeScript**: Adds static types to JavaScript for improved developer experience.
- **ShadCN**: Component library for accessible and customizable UI components.
- **Aceternity UI**: Modern UI library for enhanced design and animations.
- **NextAuth**: Authentication library for secure user login with JWT.
- **JWT**: JSON Web Tokens for secure authentication.

## Demo Link
Explore the live application at: [https://deligo-lite-client.vercel.app/](https://deligo-lite-client.vercel.app/)

© 2025 Deligo Lite. All rights reserved.
