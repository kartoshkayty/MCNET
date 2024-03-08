const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
} = require("discord.js");
const Command = require("../../classes/Command");

module.exports = new Command({
  cmd: new SlashCommandBuilder()
    .setName("spawn")
    .setDescription("Создаёт объект заданного типа.")
    .addStringOption((option) =>
      option
        .setName("сообщение")
        .setRequired(true)
        .setDescription("Укажите сообщение")
        .setChoices({
          name: "info_msg",
          value: "info_msg",
        })
    ),

  execute: async (interaction) => {
    await interaction.deferReply({ ephemeral: true });
    const type = interaction.options.getString("сообщение");

    switch (type) {
      case "info_msg":
        const embed1 = new EmbedBuilder()
          .setImage(
            "https://cdn.discordapp.com/attachments/638988859597914122/1215315140430532708/Group_746.png"
          )
          .setColor("2b2d31");
        const embed2 = new EmbedBuilder()
          .setDescription(
            "```fix\n👋 Привет!```\n> **Приветствую** @aboba на нашем **Discord сервере**! Для более приятного время провождения ознакомьтесь с информацией в данном каналом.\n\n```ansi\n[2;34m[1;34mMinecraft СНГ[0m[2;34m[0m — русскоязычное сообщество для поиска новых знакомств и создателей контента.```"
          )
          .setFields(
            {
              name: "` Участников `",
              value: "```aboba```",
              inline: true,
            },
            {
              name: "` Голосовая активность `",
              value: "```aboba```",
              inline: true,
            }
          )
          .setImage(
            "https://media.discordapp.net/attachments/937328189859057674/944647455109156884/1.png"
          )
          .setColor("2b2d31");
        const embed3 = new EmbedBuilder()
          .setDescription("```fix\n⭐ Основатели проекта```")
          .setFields(
            {
              name: "<:n3kt0:1215319651643297893> :flag_ua: Никита Nekto",
              value:
                "- [Discord](https://discordapp.com/users/490518336547848213/)\n- [Telegram](https://t.me/n3kt0off)\n- [NameMC](https://ru.namemc.com/profile/n3kt0.1)",
              inline: true,
            },
            {
              name: "<:kartoshka_yty:1215319679757852694> :flag_ru: Данил Kartoshka",
              value:
                "- [Discord](https://discordapp.com/users/715152381620387864/)\n- [Telegram](https://t.me/kartoshka_yty)\n- [GitHub](https://github.com/kartoshkayty)\n- [NameMC](https://ru.namemc.com/profile/kartoshka_tyt.1)",
              inline: true,
            }
          )
          .setImage(
            "https://media.discordapp.net/attachments/937328189859057674/944647455109156884/1.png"
          )
          .setColor("2b2d31");

        const row = new ActionRowBuilder();

        const selectMenu = new StringSelectMenuBuilder()
          .setCustomId("info_select-about-1")
          .setMaxValues(1)
          .setPlaceholder("👆 Выберите интересующий вас раздел...");

        const option1 = new StringSelectMenuOptionBuilder()
          .setValue("info_option-serverRoles-1")
          .setDescription("Информация о основных ролях на Discord сервере.")
          .setLabel("Серверные роли")
          .setEmoji("<:Minecraft_Anvil:1202970135745405019>");
        const option2 = new StringSelectMenuOptionBuilder()
          .setValue("info_option-promotionChannel-1")
          .setDescription(
            "Информация как продвигать свой контент на нашем проекте."
          )
          .setLabel("Продвижение сервера/канала")
          .setEmoji("<:Minecraft_Workbench:1202969846804123709>");
        const option3 = new StringSelectMenuOptionBuilder()
          .setValue("info_option-joinCommand-1")
          .setDescription(
            "Информация как вступить в состав персонала Minecraft СНГ. "
          )
          .setLabel("Стать частью команды")
          .setEmoji("<:Minecraft_JavaEdition:1202966097712906280>");
        const option4 = new StringSelectMenuOptionBuilder()
          .setValue("info_option-collaboration-1")
          .setDescription(
            "Информация как можно заключить сотрудничество с Minecraft СНГ."
          )
          .setLabel("Сотрудничество")
          .setEmoji("<:Minecraft_TNT:1202970082939240519>");

        selectMenu.addOptions(option1, option2, option3, option4);
        row.addComponents(selectMenu);

        await interaction.channel.send({
          embeds: [embed1, embed2, embed3],
          components: [row],
        });

        await interaction.editReply({
          content: `Вы успешно создали объект **${type}**!`,
        });
        break;
    }
  },
});
