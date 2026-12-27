# game-polish

An agent skill that helps Codex, Claude Code and similar tools make 2D browser
games that look and feel finished instead of plain shapes on a black background.

It gives the agent a fixed order of work, a color system, timings for hits,
bursts and shakes, limits for accessibility and speed, and a checklist it has to
go through by looking at screenshots.

## See the difference

Download the repository and open `index.html` in a browser. It is one small game
with a button that switches the polish on and off. The rules are the same in both.

The demo was made with Claude to show what the guidelines ask for. It is not a
benchmark, and results depend on the model and the prompt.

## Install

Copy the `skills/game-polish` folder into your project:

| Tool | Folder |
| --- | --- |
| Codex | `.agents/skills/game-polish` |
| Claude Code | `.claude/skills/game-polish` |

For any other tool, paste the text of `SKILL.md` into its instructions.

## Use

Ask for what you want. The skill should load by itself:

> Make a small browser game where I dodge falling rocks. Make it look finished.

> This game works but looks plain. Polish it without changing the rules.

## What is inside

- `skills/game-polish/SKILL.md`: the instructions
- `skills/game-polish/assets/polish.js`: optional canvas helper with no
  dependencies: sharp scaling, palettes, particles, shake, hit pause, popups
- `index.html`: the demo

## Contributing

Before and after screenshots are the most useful contribution, especially from
cases where the skill made things worse. Please include the prompt and the model.

## Türkçe

Codex ve Claude Code gibi araçların yaptığı tarayıcı oyunlarını daha düzgün
gösteren bir komut paketi. `skills/game-polish` klasörünü projenizde yukarıdaki
tabloda yazan yere kopyalayın, sonra "bu oyunu güzelleştir" deyin. Farkı görmek
için `index.html` dosyasını tarayıcıda açın.

## License

MIT
