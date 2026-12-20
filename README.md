# Home Energy Saver

A web app that helps students and families track home appliance electricity usage, see estimated monthly units and cost, and get tips to save energy.

Inspired by: Energy Consumption Tracker (Product Hunt)

## Tech Stack

- Next.js (JavaScript, App Router)
- React Context for global state
- Tailwind CSS
- Firebase Authentication
- Firebase Realtime Database
- Open-Meteo Public REST API
- Google Gemini AI
- LangChain
- Git and GitHub

## Features

- User registration and login using Email/Password.
- Google Sign-In and logout using Firebase Authentication.
- Protected routes for authenticated users.
- Add, view, update and delete household appliances.
- Store appliance information separately for each user using Firebase Realtime Database.
- Calculate estimated monthly electricity consumption and cost.
- Identify the appliance with the highest electricity consumption.
- View electricity usage reports.
- Get dynamic energy-saving tips.
- Explore eco challenges.
- View weather information using the Open-Meteo API.
- Get energy-saving suggestions and answers through a Gemini AI chatbot integrated with LangChain.

## Project Documents

- [Product Assumptions](PRODUCT-ASSUMPTIONS.md)
- [Design System](DESIGN-SYSTEM.md)

## Design & Wireframes

- View wireframes on [Figma](https://www.figma.com/design/irUJo2bXn4omk2AAI1TXnB/Wireframes?node-id=0-1&t=y4uc0wKEm4jQOpln-1)

## Firebase Database Structure

Appliance information is stored separately for each authenticated user.

```text
users/
  user_uid/
    appliances/
      appliance_id/
        name
        watts
        hours
        quantity
        createdAt
```

Firebase Realtime Database security rules ensure users can access only their own appliance information.

## Electricity Consumption Calculation

Monthly Units (kWh):

`(Wattage × Hours per Day × Quantity × 30) / 1000`

Estimated Monthly Cost:

`Monthly Units × Electricity Rate`

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/varshinidgowda/home-energy-saver.git
cd home-energy-saver
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the project root and add the required Firebase configuration and Gemini API key. Refer to `.env.example` for the variable names.

4. Start the development server:

```bash
npm run dev
```

Open http://localhost:3000

**Note:** Never commit `.env.local` or expose your Gemini API key.

## Deployment

The application can be deployed using Vercel. Configure the required Firebase and Gemini environment variables in the Vercel project settings.

## Team

- Varshini D Gowda
- Inchara Karanth

## Team Contributions

### Varshini D Gowda

- Developed the dashboard page and reusable StatCard component.
- Implemented the Navbar and Footer components.
- Worked on the Design System and project documentation.
- Developed the Eco Challenges feature.
- Implemented Firebase Authentication, including Email/Password and Google Sign-In.
- Integrated weather information using Open-Meteo.
- Implemented Gemini AI integration using LangChain.
- Contributed to responsive project development and GitHub workflow.

### Inchara Karanth

- Developed the Add Appliance page and appliance usage calculations.
- Implemented the Usage Report page.
- Developed dynamic energy-saving tips.
- Configured Firebase Realtime Database.
- Implemented appliance CRUD operations and user-specific data storage.
- Developed the Appliance Context for shared appliance data and calculations.
- Developed the AI chatbot user interface.
- Implemented protected routes and contributed to responsive design and GitHub integration.

## Future Enhancements

- Integration with smart electricity meters.
- Detailed historical electricity consumption analysis.
- Personalized energy-saving recommendations.
- Electricity tariff customization.
- Improved consumption analytics and visualizations.