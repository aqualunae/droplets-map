# Project Readme

The main focus right now is to have the map up and running. To contribute pins to the map:

- Open /app/map/markers.json
- Add your location to the array, following the existing structure.
  - Position is the latitude and longitude of the location. You can find this on another map service.
  - Title is the name of the location.
  - Icon is the marker that appears on the map.
  - Info contains an array of text to appear in the popup when the marker is clicked.
  - A location must have at least one info entry, but can have more.
  - Info contains description and author.
  - All fields are manditory.
- If your location is already there, add another entry to the info of that location instead of duplicating it.
- Open /public/icons
- Select an icon and add its filename to your location or
- Upload a new icon.

# Dependencies' Readme

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

Built with ❤️ using React Router.
