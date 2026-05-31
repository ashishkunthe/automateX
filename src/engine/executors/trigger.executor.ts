export async function triggerNodeExecutor(node: any,context:any) {
  console.log("triggered the start node");

  return {
    success: true,
    output: {
      message: "Workflow Started",
    },
  };
}
