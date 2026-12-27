# Alisa-Bot-V2
I built a Slack bot for Day 4 of Hack Club's Advent YSWS using TypeScript and Slack Bolt, hosted on Hack Club Nest!

### Key Features
* Reacts to messages containing "hi", "hello", or "hey"
* Welcomes new users that join ```#alisa-bot```
* Says goodbye to users that leave ```#alisa-bot```
* Sends a message and creates a popup for messages that contain "popup"

Alisa Bot: https://api.slack.com/apps/A0CU111TBTK

Demo (```#alisa-bot```): https://hackclub.enterprise.slack.com/archives/C0BHGKC7P51

### Instructions for Selfhosting:
1. Clone the repository
```
git clone https://github.com/Alisa-Leung/Alisa-Bot-V2.git
cd Alisa-Bot-V2
```
2. Install dependencies
```
npm init -y
npm pkg set name="bot"
npm install @slack/bolt dotenv
npm install typescript tsx typescript-eslint @eslint/js @types/node @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint --save-dev
```
3. Create a Slack app
* Go to https://api.slack.com/apps and create a new app
* Deploy the bot somewhere accessible over HTTPS (I used [Ngrok](https://ngrok.com/) to test locally, then deployed after with [Hack Club Nest](https://hackclub.app/))
* Enable Event Subscriptions and Interactivity & Shortcuts
 * Configure the Request URL as `https://YOUR_DOMAIN/slack/events` for all of these Slack interactions
* OAuth & Permissions > Bot Token Scopes:
  * channels:history
  * channels:read
  * chat:write
  * reactions:write
* Event Subscriptions:
  * member_joined_channel
  * member_left_channel
  * message.channels
* Save all of these configurations, and install the app to your workspace
4. Installation
* Copy your:
  * Slack Bot Token
  * Slack Signing Secret
  * Slack Channel ID
5. Environment Variables
* Create a `.env` file to store your environment variables, and fill in the following values
```
SLACK_BOT_TOKEN = YOUR_SLACK_BOT_TOKEN
SLACK_SIGNING_SECRET = YOUR_SLACK_SIGNING_SECRET
CHANNEL_ID = YOUR_CHANNEL_ID
```
7. Run it!
```
npm run dev
```
