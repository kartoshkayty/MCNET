const { Events, ButtonInteraction, EmbedBuilder } = require("discord.js");
const Event = require("../../classes/Event");

module.exports = new Event({
  name: Events.InteractionCreate,
  once: false,

  /**
   *
   * @param {ButtonInteraction} interaction
   */
  execute: async (interaction) => {
    if (!interaction.isButton()) return;
    if (interaction.customId !== "auth_button-howWork-1") return;

    const embed = new EmbedBuilder()
      .setDescription(
        "```ansi\n[1;2m[1;34m📘 Как это работает?[0m[0m```\n- Нажать на кнопку `✅ Авторизоваться`.\n- Авторизовать <@1202943920728969216>.\n - **Обратите внимание!** Боту будет доступна лишь та информация, которая указывается в окне авторизации.\n- Вас перебросит на сайт для авторизации аккаунта.\n\n> Если всё пройдет хорошо, то по окончанию авторизации <@1202943920728969216> уведомит вас об этом в ЛС."
      )
      .setImage(
        "https://cdn.discordapp.com/attachments/1215307354028113920/1230189169414770868/Frame_716.png"
      )
      .setColor("2b2d31");

    await interaction.reply({ embeds: [embed], ephemeral: true });
  },
});
