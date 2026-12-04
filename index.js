const APPLICATION_ID = "1555541496395206656";
const BOT_TOKEN = "MTU1NTU0MTQ5NjM5NTIwNjY1Ng.GBb16J.u3_Cz-B9TdbS6BWXfyI6HdgIiy5qBQp6ukiqbc";

const commands = [
  {
    name: "chat",
    description: "NOVA-X এর সাথে কথা বলুন",
    type: 1,
    options: [
      {
        name: "message",
        description: "আপনার মেসেজ লিখুন",
        type: 3,
        required: true
      }
    ]
  },
  {
    name: "clear",
    description: "আগের চ্যাট হিস্টোরি মুছে ফেলুন",
    type: 1
  }
];

(async () => {
  for (const cmd of commands) {
    const res = await fetch(`https://discord.com/api/v10/applications/${APPLICATION_ID}/commands`, {
      method: "POST",
      headers: {
        "Authorization": `Bot ${BOT_TOKEN}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(cmd)
    });
    console.log(cmd.name, res.status, await res.json());
  }
})();
