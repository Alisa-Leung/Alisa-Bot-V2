import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`welcome, <@${event.user}>! :D`);
        }
    });
    app.event('member_left_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`bye bye, <@${event.user}> :(`);
        }
    });
    app.message(/^(hi|hello|hey).*/, async ({ message, client }) => {
        if (message.channel === process.env.CHANNEL_ID) {
            await client.reactions.add({
                channel: process.env.CHANNEL_ID,
                timestamp: message.ts,
                name: "wavey"
            });
        }
    });
    app.message(/^(popup|pop up).*/, async ({ message, client }) => {
        if (message.channel === process.env.CHANNEL_ID && message.subtype === undefined && "user" in message) {
            await client.chat.postEphemeral({
                channel: message.channel,
                user: message.user,
                blocks: [
                    {
                        type: "header",
                        text: {
                            type: "plain_text",
                            text: "ooh a popup! :0",
                            emoji: true
                        }
                    },
                    {
                        type: "actions",
                        elements: [
                            {
                                type: "button",
                                text: {
                                    type: "plain_text",
                                    text: "click me",
                                    emoji: true
                                },
                                value: "click_me_123",
                                action_id: "actionId-0"
                            }
                        ]
                    }
                ]
            })
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('Your Slack bot is running!');
})();