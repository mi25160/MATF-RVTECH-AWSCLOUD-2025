exports.syncOCM = async () => {
  console.log("Syncking OCM data...");

  const response = await fetch("https://api.openchargemap.io/v3/poi/?key=e14f24b0-f70c-4117-a8f8-5a4a1396fee8&output=json&latitude=40.7128&longitude=-74.0060&distance=1000&maxresults=100");
  const data = await response.json();
  console.log(data);

  return {
    statusCode: 200,
    body: JSON.stringify(data),
  };
};
