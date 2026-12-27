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
            await client.chat.postMessage({
                channel: message.channel,
                text: "this is a popup message",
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
                                action_id: "popup_button"
                            }
                        ]
                    }
                ]
            })
        }
    });
    app.action('popup_button', async ({ ack, body, client }) => {
        await ack();
        if (!("trigger_id" in body)) return;
        await client.views.open({
            trigger_id: body.trigger_id,
            view: {
                type: "modal",
                title: {
                    type: "plain_text",
                    text: "My App",
                    emoji: true
                },
                close: {
                    type: "plain_text",
                    text: "close popup",
                    emoji: true
                },
                blocks: [
                    {
                        type: "header",
                        text: {
                            type: "plain_text",
                            text: "wow this is a really cool popup",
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
                                action_id: "nothing"
                            }
                        ]
                    }
                ]
            }
        });
    });
    app.action('nothing', async ({ ack }) => {
        await ack();
    })
    await app.start(process.env.PORT || 3000);
    app.logger.info('Your Slack bot is running!');
})();