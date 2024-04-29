const router = require("express").Router();

const {
  web: { discordLink },
} = require("../../configs/config.json");

router.get("*", (req, res) => {
  res.redirect(discordLink);
});

module.exports = router;