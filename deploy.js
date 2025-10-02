require('dotenv').config();
const { REST } = require('@discordjs/rest');
const { Routes } = require('discord-api-types/v9');
const fs = require('fs');
const path = require('path');

const commands = [];
const commandsPath = path.join(__dirname, 'src', 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    commands.push(command.data.toJSON());
}

const rest = new REST({ version: '9' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
    try {
        console.log('Started refreshing application (/) commands.');

        if (process.env.GUILD_ID) {
            // Register commands for a specific guild (faster for development)
            await rest.put(
                Routes.applicationGuildCommands(process.env.APPLICATION_ID, process.env.GUILD_ID),
                { body: commands },
            );
            console.log('Successfully registered guild application commands.');
        } else {
            // Register commands globally (takes up to 1 hour to update)
            await rest.put(
                Routes.applicationCommands(process.env.APPLICATION_ID),
                { body: commands },
            );
            console.log('Successfully registered global application commands.');
        }
    } catch (error) {
        console.error(error);
    }
})();