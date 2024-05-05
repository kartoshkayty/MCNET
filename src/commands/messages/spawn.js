const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");
const Command = require("../../classes/base/Command");
const Alert = require("../../classes/base/Alert");

module.exports = new Command({
  cmd: new SlashCommandBuilder()
    .setName("spawn")
    .setDescription("Создаёт сообщение заданного типа")
    .addStringOption((option) =>
      option
        .setName("сообщение")
        .setDescription("Укажите сообщение")
        .setRequired(true)
        .setChoices({
          name: "auth_message",
          value: "auth_message",
        })
    ),

  execute: async (interaction) => {
    const { options } = interaction;

    await interaction.deferReply({ ephemeral: true });
    const message = options.getString("сообщение");

    switch (message) {
      case "auth_message": {
        const embed1 = new EmbedBuilder()
          .setImage(
            "https://media.discordapp.net/attachments/1215307354028113920/1234167173409407098/Frame_750.png"
          )
          .setColor("#3AC50A");
        const embed2 = new EmbedBuilder()
          .setDescription(
            "```ansi\n[1;2m[1;37m👋 Привет друг![0m[0m```\n**Добро пожаловать на Minecraft СНГ!**\nЭто Discord сервер посвященный созданию уникального, а главное лучшего места по коммуникации для СНГ-сегмента игроков по Minecraft.\n\nНаша цель - обезопасить вас и других участников сервера от неадекватных и плохих людей. Для этого мы с нуля написали уникальную систему авторизации, которая не требует от вас ввода или передачу своих личных данных третьим лицам."
          )
          .setColor("#3AC50A")
          .setImage(
            "https://media.discordapp.net/attachments/1215307354028113920/1234436879760490577/Frame_744.png"
          );

        const row = new ActionRowBuilder();
        const button = new ButtonBuilder()
          .setCustomId("auth_button-start-1")
          .setLabel("Авторизоваться")
          .setStyle(ButtonStyle.Success);

        row.addComponents(button);

        await interaction.channel.send({
          embeds: [embed1, embed2],
          components: [row],
        });
        break;
      }
    }

    const embed = new Alert()
      .setTitle("Успешно")
      .setDescription(`Вы успешно создали сообщение **${message}**!`)
      .setType("Success");

    await interaction.editReply({ embeds: [embed] });
  },
});
