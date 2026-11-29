export function init() {
  (async () => {
    const repos = [
      {
        "cmd": "tip", "args": [
          { "arg": "fey create @project", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey create @tip 10 Change to immediate mode GUI", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey show @all", "out": "//---- Cursor ----//\n\n@id:2 | @title:Make simple version first | @critical:8 | @done:false\n" },
        ]
      },
      {
        "cmd": "tip", "args": [
          { "arg": "fey create @project", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey create @tip 10 Change to immediate mode GUI", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey show @all", "out": "//---- Cursor ----//\n\n@id:2 | @title:Make simple version first | @critical:8 | @done:false\n" },
        ]
      },
      {
        "cmd": "tip", "args": [
          { "arg": "fey create @project", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey create @tip 10 Change to immediate mode GUI", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey show @all", "out": "//---- Cursor ----//\n\n@id:2 | @title:Make simple version first | @critical:8 | @done:false\n" },
        ]
      },
      {
        "cmd": "tip", "args": [
          { "arg": "fey create @project", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey create @tip 10 Change to immediate mode GUI", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey show @all", "out": "//---- Cursor ----//\n\n@id:2 | @title:Make simple version first | @critical:8 | @done:false\n" },
        ]
      },
      {
        "cmd": "tip", "args": [
          { "arg": "fey create @project", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey create @tip 10 Change to immediate mode GUI", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey show @all", "out": "//---- Cursor ----//\n\n@id:2 | @title:Make simple version first | @critical:8 | @done:false\n" },
        ]
      },
      {
        "cmd": "tip", "args": [
          { "arg": "fey create @project", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey create @tip 10 Change to immediate mode GUI", "out": "//---- Cursor ----//\n\n" },
          { "arg": "fey show @all", "out": "//---- Cursor ----//\n\n@id:2 | @title:Make simple version first | @critical:8 | @done:false\n" },
        ]
      },
    ];
    repos.forEach(repo => {
      const term_container = document.createElement("div");
      term_container.classList.add("term");
      const term_content = document.createElement("pre");
      term_container.append(term_content);
      term_content.classList.add("term-main")
      const container = document.querySelector(".content");
      const div = document.createElement("div");
      const project = document.createElement("p");
      div.appendChild(project);
      project.textContent = repo.cmd;
      const prompt = `<span class="prompt"> ~</span>\n&rsaquo; `;
      const term_el = document.createElement("div");
      term_el.append(term_container);
      const termMain = term_el.querySelector(".term-main");
      repo.args.forEach(a => {
        termMain.innerHTML += `${prompt}<span class="command">${repo.cmd}</span> ${a.arg}\n${a.out}`;
      });
      termMain.innerHTML += `${prompt}`;
      div.appendChild(term_el);
      container.appendChild(div);
    });
  })();
}
