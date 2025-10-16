const express = require("express");
const router = express.Router();
const Mail = require("../models/Mail");
const blacklistedDomains = require("../blacklist");

router.get("/", async (req, res) => {
  try {
    const mails = await Mail.find();
    res.json(mails);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { emails } = req.body;

    if (!emails || !Array.isArray(emails) || emails.length === 0) {
      return res.status(400).json({ error: "Emails array is required" });
    }

    const forbiddenEmails = emails.filter(email => {
      const domain = email.split("@")[1];
      return domain && blacklistedDomains.includes(domain.toLowerCase());
    });

    if (forbiddenEmails.length > 0) {
      return res.status(400).json({
        error: `The following emails contain forbidden domains: ${forbiddenEmails.join(", ")}`
      });
    }

    const result = [];
    for (let email of emails) {
      let mail = await Mail.findOne({ email });
      if (mail) {
        mail.repeats += 1;
      } else {
        mail = new Mail({ email, repeats: 1 });
      }
      await mail.save();
      result.push(mail);
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;