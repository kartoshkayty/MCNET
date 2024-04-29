const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
  ButtonBuilder,
  ButtonStyle,
  PermissionsBitField,
} = require("discord.js");
const Command = require("../../classes/Command");
const info = require("../../models/info");

module.exports = new Command({
  cmd: new SlashCommandBuilder()
    .setName("spawn")
    .setDescription("Создаёт объект заданного типа.")
    .addStringOption((option) =>
      option
        .setName("сообщение")
        .setRequired(true)
        .setDescription("Укажите сообщение")
        .setChoices(
          {
            name: "info_msg",
            value: "info_msg",
          },
          {
            name: "support_msg",
            value: "support_msg",
          },
          {
            name: "start_msg",
            value: "start_msg",
          }
        )
    )
    .setDefaultMemberPermissions(PermissionsBitField.Flags.Administrator),

  execute: async (interaction) => {
    await interaction.deferReply({ ephemeral: true });
    const type = interaction.options.getString("сообщение");

    const { channel } = interaction;

    switch (type) {
      case "info_msg": {
        const embed1 = new EmbedBuilder()
          .setImage(
            "https://cdn.discordapp.com/attachments/1215307354028113920/1222117966238187530/image_451.png"
          )
          .setColor("2b2d31");
        const embed2 = new EmbedBuilder()
          .setDescription(
            "```ansi\n👋 [2;36mПривет![0m```\n> **Приветствую** @aboba на нашем **Discord сервере**! Для более приятного время провождения ознакомьтесь с информацией в данном канале.\n\n```ansi\n[2;36m[1;36mMinecraft СНГ[0m[2;36m[0m — русскоязычное сообщество для поиска новых знакомств и создателей контента.```"
          )
          .setFields(
            {
              name: "` 👥 Участников `",
              value: "```aboba```",
              inline: true,
            },
            {
              name: "` 🔊 Голосовая активность `",
              value: "```aboba```",
              inline: true,
            }
          )
          .setImage(
            "https://media.discordapp.net/attachments/937328189859057674/944647455109156884/1.png"
          )
          .setColor("2b2d31");

        const row = new ActionRowBuilder();

        const selectMenu = new StringSelectMenuBuilder()
          .setCustomId("info_select-other-1")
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

        selectMenu.addOptions(option1, option2, option3);
        row.addComponents(selectMenu);

        const msg = await channel.send({
          embeds: [embed1, embed2],
          components: [row],
        });

        await info.deleteMany();
        await info.create({
          messageId: msg.id,
          channelId: channel.id,
        });
        break;
      }

      case "support_msg": {
        const embed1 = new EmbedBuilder()
          .setColor("2b2d31")
          .setImage(
            "https://media.discordapp.net/attachments/1215307354028113920/1222139409550282782/image_457.png"
          );
        const embed2 = new EmbedBuilder()
          .setColor("2b2d31")
          .setDescription(
            "```ansi\n🎧 Связь с [2;36mподдержкой[0m```\n> Возник **вопрос** по поводу функций сервера или какой-то участник неприемлемо себя ведет?\n> \n> Отправьте своё обращение в техническую поддержку и наша **модерация поможет** вам разобраться и ответить на все интересующие вас вопросы **в кротчайшие сроки**!"
          )
          .setImage(
            "https://media.discordapp.net/attachments/937328189859057674/944647455109156884/1.png"
          );

        const row1 = new ActionRowBuilder();

        const button1 = new ButtonBuilder()
          .setCustomId("appeal_button-create-1")
          .setStyle(ButtonStyle.Primary)
          .setLabel("Написать")
          .setEmoji("📨");
        const button2 = new ButtonBuilder()
          .setCustomId("report_button-create-1")
          .setStyle(ButtonStyle.Danger)
          .setLabel("Пожаловаться")
          .setEmoji("📝");

        row1.addComponents(button1, button2);

        await channel.send({
          embeds: [embed1, embed2],
          components: [row1],
        });
      }

      case "start_msg": {
        const embed1 = new EmbedBuilder()
          .setDescription(
            "```ansi\n[2;34m[1;34m👋 Привет друг![0m[2;34m[0m```\n**Добро пожаловать на Minecraft СНГ!**\nЭто Discord сервер посвященный созданию уникального, а главное лучшего места по коммуникации для СНГ-сегмента игроков по Minecraft.\n\nНаша цель - обезопасить вас и других участников сервера от неадекватных и плохих людей. Для этого мы с нуля написали уникальную систему авторизации, которая не требует от вас ввода или передачу своих личных данных третьим лицам."
          )
          .setImage(
            "https://cdn.discordapp.com/attachments/1215307354028113920/1230184152335253504/Fram14e_716.png"
          )
          .setColor("2b2d31");

        const row = new ActionRowBuilder();

        const button1 = new ButtonBuilder()
          .setCustomId("auth_button-start-1")
          .setEmoji("✅")
          .setLabel("Авторизоваться")
          .setStyle(ButtonStyle.Secondary);
        const button2 = new ButtonBuilder()
          .setCustomId("auth_button-howWork-1")
          .setEmoji("📘")
          .setLabel("Как это работает")
          .setStyle(ButtonStyle.Secondary);

        row.addComponents(button1, button2);

        await channel.send({
          embeds: [embed1],
          components: [row],
        });
        break;
      }
    }

    await interaction.editReply({
      content: `Вы успешно создали объект **${type}**!`,
    });
  },
});
