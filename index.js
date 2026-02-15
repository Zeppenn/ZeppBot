const { Client, GatewayIntentBits } = require('discord.js');

const TOKEN = process.env.DISCORD_TOKEN; // vi bruger env var (mere sikkert)

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once('ready', () => {
  console.log(`✅ Online som ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
  try {
    const roleName = 'Guest';
    const role = member.guild.roles.cache.find(r => r.name === roleName);

    if (!role) {
      console.log(`⚠️ Rollen "${roleName}" findes ikke på serveren.`);
      return;
    }

    await member.roles.add(role);
    console.log(`✅ Gav "${roleName}" til ${member.user.tag}`);
  } catch (err) {
    console.error('❌ Kunne ikke give rolle:', err);
  }
});

client.login(TOKEN);
