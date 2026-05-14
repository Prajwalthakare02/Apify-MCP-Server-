import client from "../config/apify";

export async function startActor(
  actorId: string,
  input: any
) {
  try {
    const run = await client
      .actor(actorId)
      .call(input);

    console.log("Actor started successfully!");

    return run;
  } catch (error) {
    console.error("Error starting actor:", error);

    throw error;
  }
}

export async function getRunStatus(
  runId: string
) {
  try {
    const run = await client
      .run(runId)
      .get();

    if (!run) {
      throw new Error("Run not found");
    }

    return run;
  } catch (error) {
    console.error(
      "Error fetching run status:",
      error
    );

    throw error;
  }
}

export async function getRunResult(
  datasetId: string
) {
  try {
    const datasetItems = await client
      .dataset(datasetId)
      .listItems();

    return datasetItems;
  } catch (error) {
    console.error(
      "Error fetching dataset results:",
      error
    );

    throw error;
  }
}

export async function listRuns() {
  try {
    const runs = await client
      .runs()
      .list({
        limit: 10,
      });

    return runs;
  } catch (error) {
    console.error(
      "Error fetching runs:",
      error
    );

    throw error;
  }
}