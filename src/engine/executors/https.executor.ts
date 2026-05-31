import axios from "axios";

export async function httpExecutor(node: any, context: any) {
  try {
    const url = node.data.url;

    const response = await axios.get(url);

    return {
      success: true,
      output: response.data,
    };
  } catch (error) {
    console.log("https executor failed", error);

    return {
      success: false,
      error: "Http Executor failed ! Check if all passed data are valid",
    };
  }
}
