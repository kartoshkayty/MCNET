const { EmbedBuilder } = require("discord.js");
const { default: axios } = require("axios");

const e = require("express");

const user = require("../../models/user");

const {
  web: { discordLink },
  slashCommands: { guildId },
} = require("../../configs/config.json");
const { guestRole, memberRole } = require("../../configs/roles.json");

const Client = require("../../classes/Client");

class AuthController {
  /**
   * @typedef {{client: Client}} reqOpt
   * @param {e.Request & reqOpt} req
   * @param {e.Response} res
   * @param {e.NextFunction} next
   */
  async login(req, res, next) {
    const { code, state } = req.query;

    const ip = req.headers["cf-connecting-ip"];

    if (!code || !state || !ip) return res.redirect(discordLink);

    const userdb = await user.findOne({ state });

    if (!userdb || userdb.status !== "pending")
      return res.redirect(discordLink);

    userdb.ip = ip;

    const tokenRequest = await req.client.oauth
      .tokenRequest({ code, grantType: "authorization_code" })
      .catch(() => undefined);

    if (!tokenRequest) return res.redirect(discordLink);

    const oauthUser = await req.client.oauth
      .getUser(tokenRequest.access_token)
      .catch(() => undefined);

    if (!oauthUser) return res.redirect(discordLink);

    const guild = req.client.guilds.cache.get(guildId);
    const memberGuild = await guild.members
      .fetch(userdb.userId)
      .catch(() => undefined);

    if (!memberGuild) return res.redirect(discordLink);

    const embed = new EmbedBuilder()
      .setAuthor({
        name: "ОШИБКА",
        iconURL:
          "https://media.discordapp.net/attachments/1215307354028113920/1230526720449187920/Frame_731.png",
      })
      .setTitle("Аккаунт не авторизирован")
      .setDescription(
        "К сожалению, что ваш аккаунт не прошел проверку нашей системой."
      )
      .setColor("cc393b");

    const embed2 = new EmbedBuilder()
      .setAuthor({
        name: "ОШИБКА",
        iconURL:
          "https://media.discordapp.net/attachments/1215307354028113920/1230526720449187920/Frame_731.png",
      })
      .setTitle("Аккаунт не авторизирован")
      .setDescription(
        "Что-то пошло не так, попробуйте пройти авторизацию снова."
      )
      .setColor("cc393b");

    if (oauthUser.id !== memberGuild.id) {
      res.redirect(discordLink);

      await memberGuild.send({ embeds: [embed] }).catch(() => undefined);

      userdb.status = "failed";
      await userdb.save();

      return;
    }

    const sameUserIp = await user.findOne({ ip });

    if (sameUserIp) {
      res.redirect(discordLink);

      await memberGuild.send({ embeds: [embed] }).catch(() => undefined);

      userdb.status = "failed";
      await userdb.save();

      return;
    }

    /**
     * @typedef {{status: "success" | "fail", isp: string, org: string, proxy: boolean, hosting: boolean}} IOpt
     * @type {{data: IOpt}}
     */
    const { data: ipData } = await axios
      .get(
        `http://ip-api.com/json/${ip}?fields=status,message,isp,org,proxy,hosting`
      )
      .catch(() => undefined);

    if (!ipData || ipData.status === "fail") {
      res.redirect(discordLink);

      await memberGuild.send({ embeds: [embed2] }).catch(() => undefined);

      return;
    }

    if (ipData.proxy || ipData.hosting) {
      res.redirect(discordLink);

      await memberGuild.send({ embeds: [embed] }).catch(() => undefined);

      userdb.status = "failed";
      await userdb.save();

      return;
    }

    res.redirect(discordLink);

    userdb.status = "verified";

    await userdb.save();

    const { roles } = memberGuild;
    await roles.remove(guestRole);
    await roles.add(memberRole);

    const embed3 = new EmbedBuilder()
      .setAuthor({
        name: "УСПЕШНО",
        iconURL:
          "https://media.discordapp.net/attachments/1215307354028113920/1230531187303518338/Frame_733.png",
      })
      .setColor("6ec854")
      .setTitle("Аккаунт авторизирован")
      .setDescription(
        "Поздравляю! Теперь вы стали полноценным участником **Minecraft СНГ**."
      );

    await memberGuild.send({ embeds: [embed3] }).catch(() => undefined);
  }
}

module.exports = new AuthController();