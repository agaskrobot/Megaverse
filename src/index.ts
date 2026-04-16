import {
  CellType,
  ComethDirection,
  fetchCometh,
  fetchPolyanet,
  fetchSoloon,
  getGoal,
  sleep,
  SoloonColor,
} from "./api";

function getSoloonColor(cell: CellType): SoloonColor {
  switch (cell) {
    case CellType.BLUE_SOLOON:
      return SoloonColor.BLUE;
    case CellType.RED_SOLOON:
      return SoloonColor.RED;
    case CellType.PURPLE_SOLOON:
      return SoloonColor.PURPLE;
    case CellType.WHITE_SOLOON:
      return SoloonColor.WHITE;
    default:
      throw new Error(`Unknown soloon color: ${cell}`);
  }
}

function getComethDirection(cell: CellType): ComethDirection {
  switch (cell) {
    case CellType.UP_COMETH:
      return ComethDirection.UP;
    case CellType.DOWN_COMETH:
      return ComethDirection.DOWN;
    case CellType.RIGHT_COMETH:
      return ComethDirection.RIGHT;
    case CellType.LEFT_COMETH:
      return ComethDirection.LEFT;
    default:
      throw new Error(`Unknown cometh direction: ${cell}`);
  }
}

async function buildGoal() {
  const result = await getGoal();
  const cols = result[0].length;
  const rows = result.length;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = result[r][c];
      if (cell === CellType.POLYANET) {
        await fetchPolyanet(r, c);
      } else if (cell.includes("SOLOON")) {
        const color = getSoloonColor(cell);
        await fetchSoloon(r, c, color);
      } else if (cell.includes("COMETH")) {
        const direction = getComethDirection(cell);
        await fetchCometh(r, c, direction);
      }
      await sleep(500);
    }
  }
}

buildGoal();
