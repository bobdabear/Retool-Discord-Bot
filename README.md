# Retool Discord Bot

A Discord bot built with Node.js and discord.js, integrated with Retool for enhanced functionality.

## Features

- Slash command support
- Modular command and event system
- Environment-based configuration
- Ready for Retool integration

## Prerequisites

- Node.js 16.x or higher
- A Discord bot token from [Discord Developer Portal](https://discord.com/developers/applications)

## Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

4. Fill in your Discord bot token in `.env`:
   ```
   DISCORD_TOKEN=your_bot_token_here
   ```

## Configuration

### Discord Bot Setup

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to the "Bot" section
4. Create a bot user
5. Copy the token and paste it in your `.env` file
6. Enable the following intents in the Bot settings:
   - Server Members Intent
   - Message Content Intent

### Inviting the Bot

Generate an invite link with the following permissions:
- Send Messages
- Use Slash Commands
- Read Message History
- Mention Everyone (optional)

Invite URL format:
```
https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=414464658496&scope=bot%20applications.commands
```

## Usage

### Development

Run the bot in development mode with auto-restart:
```bash
npm run dev
```

### Production

Run the bot in production:
```bash
npm start
```

## Project Structure

```
src/
├── commands/     # Slash commands
│   └── ping.js   # Example ping command
├── events/       # Discord.js events
│   ├── ready.js
│   └── interactionCreate.js
└── index.js      # Main bot file
```

## Adding Commands

Create new command files in `src/commands/` following this structure:

```javascript
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('commandname')
        .setDescription('Command description'),
    async execute(interaction) {
        // Command logic here
        await interaction.reply('Response!');
    },
};
```

## Adding Events

Create new event files in `src/events/` following this structure:

```javascript
module.exports = {
    name: 'eventName',
    once: false, // Set to true for one-time events like 'ready'
    execute(...args) {
        // Event logic here
    },
};
```

## Retool Integration

This bot is designed to work with Retool. Add your Retool-specific logic in the appropriate command or event files.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details