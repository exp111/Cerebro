import {Client, Partials, GatewayIntentBits} from "discord.js";

const client = new Client({
    intents: [
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMessagePolls,
        //GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent
    ],
    partials: [Partials.Channel]
});

client.on('clientReady', () => {
    console.log("Ready!");
});

client.on('messageCreate', context => {
    if (context.author.bot) return;

    if (context.mentions.users.find(x => x === client.user)) {
        context.react('💕');
    }

    let queries = [];

    let matches = context.content.match(/({{.+?}}|<<.+?>>)/gi);

    if (matches) {
        for (let match of matches) {
            queries.push({
                match: match.replace(/[<>{}]/gmi, ''),
                official: new RegExp(/{{.+?}}/gi).test(match)
            });
        }
    }

    if (queries.length > 1) {
        //PromptForConsolidation(context, queries);
    } else {
        //HandleCardQueries(context, queries);
    }

    let officialRuleMatches = context.content.match(/\(\(.+?\)\)/gi);

    /*if (officialRuleMatches) {
        const command = client.commands.get('rule');

        for (let match of officialRuleMatches) {
            context.options = new ArtificialInteraction(true, match.replace(/[()]/gmi, ''));

            try {
                command.execute(context);
            } catch (error) {
                console.error(error);

                SendContentAsEmbed(context, 'There was an error while executing this command!', true);
            }
        }
    }*/
});

console.log("Logging in...");
client.login(process.env.DISCORD_TOKEN);
