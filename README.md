# 🧠 Neurosity Crown Web App

A React web application that connects to the Neurosity Crown brain-computer interface device via Bluetooth to visualize real-time brain data.

## Features

- **Secure Authentication**: Login with your Neurosity account credentials
- **Real-time Data Visualization**: View live brain metrics including:
  - Signal Quality monitoring
  - Calm levels
  - Focus levels
  - Kinesis (motor imagery detection)
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, dark-themed interface with smooth animations

## Prerequisites

Before you begin, ensure you have:

- Node.js (v16 or higher) installed
- A Neurosity Crown device
- A Neurosity account (sign up at [neurosity.co](https://neurosity.co))
- Modern web browser with Web Bluetooth support (Chrome, Edge, or Opera recommended)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd neurosity-crown-web-app
```

2. Install dependencies:
```bash
npm install
```

## Usage

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

3. Enter your Neurosity account credentials to connect to your Crown device

4. Once connected, you'll see real-time brain data visualizations

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Connection.jsx      # Authentication and connection UI
│   ├── Connection.css
│   ├── BrainData.jsx        # Brain metrics visualization
│   └── BrainData.css
├── hooks/
│   └── useNeurosity.js      # Custom hook for Neurosity SDK
├── App.jsx                  # Main application component
├── App.css
├── main.jsx                 # Application entry point
└── index.css
```

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and dev server
- **@neurosity/sdk** - Official Neurosity JavaScript SDK
- **CSS3** - Styling with modern features (Grid, Flexbox, Gradients)

## How It Works

1. **Authentication**: The app uses the Neurosity SDK to authenticate with your account
2. **Device Connection**: Once authenticated, the SDK automatically connects to your Crown device
3. **Data Streaming**: The app subscribes to various brain metrics:
   - `calm()` - Measures relaxation levels
   - `focus()` - Measures concentration levels
   - `kinesis()` - Detects motor imagery
   - `signalQuality()` - Monitors electrode connection quality
4. **Real-time Updates**: All metrics update in real-time as new data arrives

## Troubleshooting

### Connection Issues
- Ensure your Crown device is powered on and charged
- Check that you're using a supported browser (Chrome/Edge recommended)
- Verify your Neurosity account credentials are correct

### No Data Showing
- Wait a few seconds after connecting for data to start streaming
- Check the signal quality indicator - poor quality may affect data reliability
- Ensure the Crown device is properly fitted on your head

### Browser Compatibility
- This app requires Web Bluetooth API support
- Use Chrome, Edge, or Opera browsers
- Firefox and Safari have limited Web Bluetooth support

## Security Note

This application handles your Neurosity credentials. Never share your login information, and always use the app over HTTPS in production.

## Learn More

- [Neurosity Documentation](https://docs.neurosity.co)
- [Neurosity SDK on GitHub](https://github.com/neurosity/neurosity-sdk-js)
- [React Documentation](https://react.dev)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
