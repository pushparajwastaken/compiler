import { createClient } from "redis";
const client = createClient();

client.connect().then(async () => {
  while (1) {
    const response = await client.rPop("Problems");
    if (!response) {
      await new Promise((r) => {
        setTimeout(r, 1000);
      });
    }
    const parsedResponse = JSON.parse(response ?? "null");
    if (parsedResponse === null) {
      throw new Error("Parsed response is null");
    }
    const code = parsedResponse.code;
    const language = parsedResponse.language;
    if (language === "c++") {
      console.log("Running CPP Code", parsedResponse.userId);
      await new Promise((r) => {
        setTimeout(r, 5000);
      });
    }
    if (language === "js") {
      console.log("Running JavaScript Code");
      await new Promise((r) => {
        setTimeout(r, 5000);
      });
    }
    //update the status in the db
  }
});
