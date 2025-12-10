# WhatsApp Web Status Extension

A Chrome browser extension that adds a set of floating action buttons to the WhatsApp Web interface, enabling users to send status updates to an external API based on the currently active conversation contact.

---

## Features

-   **Dynamic Button Injection**: Automatically displays status buttons when a conversation is open
-   **Contact Detection**: Extracts phone numbers from active WhatsApp Web conversations
-   **API Integration**: Sends status updates to a configurable external API endpoint
-   **Real-time Updates**: Uses MutationObserver to monitor DOM changes and maintain button visibility
-   **Error Handling**: Displays error indicators when contact information cannot be detected

---

## Installation

### Prerequisites

-   Google Chrome (version 88+ with Manifest V3 support)
-   Active WhatsApp Web account
-   Internet connection for API communication

### Developer Mode Installation

1. Clone or download this repository to your local machine
2. Open Google Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** in the top-right corner
4. Click **"Load unpacked"** (or "Carregar sem compactação" in Portuguese)
5. Select the directory containing the extension files:
    - `manifest.json`
    - `config.js`
    - `content.js`
    - `icon.png`
6. The extension will be installed and activated immediately
7. Navigate to `https://web.whatsapp.com`, open a conversation, and observe the floating buttons in the bottom-right corner

---

## Configuration

### API Endpoint Setup

Before using the extension, configure the API endpoint URL:

1. Open `config.js` in the extension directory
2. Update the `API_URL` value with your target API endpoint:

```javascript
const CONFIG = {
    API_URL: "https://your-api-endpoint.com/api/path",
};
```

3. Reload the extension in `chrome://extensions` to apply changes

---

## Usage

1. Open WhatsApp Web (`https://web.whatsapp.com`)
2. Select a conversation to view the contact's chat
3. Locate the floating action buttons in the bottom-right corner of the screen
4. Click the button corresponding to the status you wish to send to the API
5. A confirmation alert will indicate success or error status

### Available Status Buttons

The extension provides six status buttons, each mapped to a specific status value:

| Button                | Status Value         | Description                           |
| --------------------- | -------------------- | ------------------------------------- |
| 🟢 Research Started   | `research_started`   | Indicates research has been initiated |
| 🟣 Research Completed | `research_completed` | Indicates research has been completed |
| ⚫ Sent               | `sent`               | Indicates message has been sent       |
| 🔵 Proposal           | `proposal`           | Indicates proposal has been heard     |
| 🟣 Accept             | `accept`             | Indicates test has been accepted      |
| 🟢 Active             | `active`             | Indicates robot has been activated    |

### Error Handling

-   If no phone number is detected, a gray error button will appear
-   Clicking the error button displays a message indicating the phone number could not be identified
-   Check the browser console (F12 → Console) for detailed error messages

---

## Architecture

### How It Works

The extension injects a content script (`content.js`) into WhatsApp Web pages matching the pattern `https://web.whatsapp.com/*`. The script:

1. **Contact Detection**: Extracts phone numbers from the active conversation header using DOM selectors
2. **Button Management**: Dynamically creates and manages floating action buttons based on conversation state
3. **API Communication**: Sends POST requests to the configured API endpoint with contact phone number and status
4. **DOM Monitoring**: Utilizes `MutationObserver` to track page changes and ensure buttons remain visible when conversations are active

### File Structure

```
whatsapp-button/
├── manifest.json      # Extension manifest (Manifest V3)
├── config.js          # API configuration file
├── content.js         # Main content script with button logic
├── icon.png           # Extension icon
└── readme.md          # This file
```

### Key Components

-   **`manifest.json`**: Defines extension metadata, permissions, and content script injection rules
-   **`config.js`**: Centralized configuration for API endpoint URL
-   **`content.js`**: Core logic for contact detection, button rendering, and API communication

---

## API Integration

### Request Format

The extension sends POST requests to the configured API endpoint with the following payload:

```json
{
    "phone": "5511999999999",
    "status": "research_started"
}
```

### Supported Status Values

-   `research_started`
-   `research_completed`
-   `sent`
-   `proposal`
-   `accept`
-   `active`

### Response Handling

-   **Success (200 OK)**: Displays success alert with translated status message
-   **Error**: Logs error to console and displays error alert to user

---

## Development

### Debugging

1. Open Chrome DevTools (F12) while on WhatsApp Web
2. Navigate to the Console tab to view logs and errors
3. Check the Network tab to inspect API requests and responses
4. Use the Elements tab to inspect the injected button elements

### Common Issues

**Buttons not appearing:**

-   Verify the extension is enabled in `chrome://extensions`
-   Check browser console for JavaScript errors
-   Ensure you're on `https://web.whatsapp.com`
-   Verify a conversation is actively open

**API requests failing:**

-   Verify the API URL in `config.js` is correct
-   Check network connectivity
-   Inspect Network tab in DevTools for request details
-   Verify CORS settings on the API server

**Phone number not detected:**

-   WhatsApp Web interface may have changed
-   Check if the conversation header structure matches expected selectors
-   Review `getChatNumber()` function in `content.js`

---

## Browser Compatibility

-   **Chrome**: ✅ Fully supported (Manifest V3)
-   **Edge**: ✅ Supported (Chromium-based)
-   **Opera**: ✅ Supported (Chromium-based)
-   **Firefox**: ❌ Not supported (requires Manifest V2 conversion)
-   **Safari**: ❌ Not supported

---

## Security Considerations

-   The extension only runs on `https://web.whatsapp.com` domain
-   API requests are sent directly from the browser (no proxy)
-   Phone numbers are extracted from the DOM and sent to external APIs
-   Ensure your API endpoint implements proper authentication and validation
-   Consider implementing rate limiting on the API side

---

## Limitations

-   Extension functionality is limited to WhatsApp Web interface
-   Buttons are dynamically added and may be removed if conversation closes
-   Phone number detection relies on WhatsApp Web DOM structure (may break with UI updates)
-   No built-in authentication mechanism for API requests

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

MIT License

Copyright (c) 2024

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## Support

For issues, questions, or contributions, please open an issue on the repository or contact the maintainers.
