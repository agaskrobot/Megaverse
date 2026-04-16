const CANDIDATE_ID = "ac50de13-7481-4185-ac7d-51ec5fdb90e3";
const BASE_URL = "https://challenge.crossmint.io/api/";

export enum CellType {
  SPACE = "SPACE",
  POLYANET = "POLYANET",
  WHITE_SOLOON = "WHITE_SOLOON",
  BLUE_SOLOON = "BLUE_SOLOON",
  RED_SOLOON = "RED_SOLOON",
  PURPLE_SOLOON = "PURPLE_SOLOON",
  UP_COMETH = "UP_COMETH",
  DOWN_COMETH = "DOWN_COMETH",
  RIGHT_COMETH = "RIGHT_COMETH",
  LEFT_COMETH = "LEFT_COMETH",
}

export enum SoloonColor {
  WHITE = "white",
  BLUE = "blue",
  RED = "red",
  PURPLE = "purple",
}

export enum ComethDirection {
  UP = "up",
  DOWN = "down",
  RIGHT = "right",
  LEFT = "left",
}

interface Result {
  goal: CellType[][];
}

export async function getGoal(): Promise<CellType[][]> {
  try {
    const response = await fetch(`${BASE_URL}/map/${CANDIDATE_ID}/goal`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = (await response.json()) as Result;
    return result.goal;
  } catch (error) {
    throw new Error(`Failed to fetch goal: ${error}`);
  }
}

export async function fetchPolyanet(row: number, column: number) {
  try {
    const response = await fetch(`${BASE_URL}polyanets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        candidateId: CANDIDATE_ID,
        row,
        column,
      }),
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
  } catch (error) {
    throw new Error(`Failed to fetch Polyanet: ${error}`);
  }
}

export async function fetchSoloon(
  row: number,
  column: number,
  color: SoloonColor,
) {
  try {
    const response = await fetch(`${BASE_URL}soloons`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        candidateId: CANDIDATE_ID,
        row,
        column,
        color,
      }),
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
  } catch (error) {
    throw new Error(`Failed to fetch Soloon: ${error}`);
  }
}

export async function fetchCometh(
  row: number,
  column: number,
  direction: ComethDirection,
) {
  try {
    const response = await fetch(`${BASE_URL}comeths`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        candidateId: CANDIDATE_ID,
        row,
        column,
        direction,
      }),
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
  } catch (error) {
    throw new Error(`Failed to fetch Cometh: ${error}`);
  }
}

export async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
