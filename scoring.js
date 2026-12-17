(() => {
  const freshMatch = () => ({
    sets: [0, 0],
    games: [0, 0],
    points: [0, 0],
    tieBreak: false,
    tiePoints: [0, 0],
    finished: false,
    winner: null
  });

  let match = freshMatch();
  let history = [];

  const $ = (id) => document.getElementById(id);
  const pointNames = ["0", "15", "30", "40"];

  function snapshot() {
    history.push(JSON.stringify(match));
    if (history.length > 100) history.shift();
  }

  function winSet(team) {
    match.sets[team]++;
    // El tie-break se juega al llegar a 5-5: el set termina 7-6.
    match.games = team === 0 ? [7, 6] : [6, 7];
    match.points = [0, 0];
    match.tiePoints = [0, 0];
    match.tieBreak = false;
    if (match.sets[team] === 2) {
      match.finished = true;
      match.winner = team;
    } else {
      match.games = [0, 0];
    }
  }

  function addGame(team) {
    match.games[team]++;
    match.points = [0, 0];
    if (match.games[0] === 5 && match.games[1] === 5) {
      match.tieBreak = true;
      match.tiePoints = [0, 0];
      return;
    }
    const other = 1 - team;
    if (match.games[team] >= 6 && match.games[team] - match.games[other] >= 2) {
      match.sets[team]++;
      match.games = [0, 0];
      if (match.sets[team] >= 2) {
        match.finished = true;
        match.winner = team;
      }
    }
  }

  function addPoint(team) {
    if (match.finished) return;
    snapshot();

    if (match.tieBreak) {
      match.tiePoints[team]++;
      const other = 1 - team;
      if (match.tiePoints[team] >= 7 && match.tiePoints[team] - match.tiePoints[other] >= 2) {
        winSet(team);
      }
    } else {
      const other = 1 - team;
      const a = match.points[team];
      const b = match.points[other];

      if (a < 3) {
        match.points[team]++;
      } else if (a === 3 && b < 3) {
        addGame(team);
      } else if (a === 3 && b === 3) {
        match.points[team] = 4;
      } else if (a === 4) {
        addGame(team);
      } else if (b === 4) {
        match.points[other] = 3;
      }
    }
    render();
  }

  function render() {
    $("sets-a").textContent = match.sets[0];
    $("sets-b").textContent = match.sets[1];
    $("games-a").textContent = match.games[0];
    $("games-b").textContent = match.games[1];

    if (match.tieBreak) {
      $("point-a").textContent = match.tiePoints[0];
      $("point-b").textContent = match.tiePoints[1];
      $("status").textContent = "Tie-break";
      $("detail").textContent = "A 7 puntos, con diferencia de 2";
    } else {
      $("point-a").textContent = pointNames[match.points[0]] || "AD";
      $("point-b").textContent = pointNames[match.points[1]] || "AD";
      $("status").textContent = match.finished
        ? (match.winner === 0 ? "¡Gana Pareja A!" : "¡Gana Pareja B!")
        : "Juego en curso";
      $("detail").textContent = match.finished
        ? "Partido terminado · 2 sets ganados"
        : "Mejor de 3 sets";
    }

    $("point-a").disabled = match.finished;
    $("point-b").disabled = match.finished;
    $("undo").disabled = history.length === 0;
  }

  $("point-a").addEventListener("click", () => addPoint(0));
  $("point-b").addEventListener("click", () => addPoint(1));
  $("undo").addEventListener("click", () => {
    if (!history.length) return;
    match = JSON.parse(history.pop());
    render();
  });
  $("reset").addEventListener("click", () => {
    if (!confirm("¿Quieres reiniciar el partido? Se perderá el marcador actual.")) return;
    match = freshMatch();
    history = [];
    render();
  });

  render();
})();