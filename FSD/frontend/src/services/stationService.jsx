export async function fetchStations(latitude, longitude) {
  // Simulated API for learning purposes
  // Replace with real backend later

  await new Promise((resolve) => setTimeout(resolve, 1000));

  return [
    {
      id: 1,
      name: "EV Power Station",
      latitude: latitude + 0.01,
      longitude: longitude + 0.01,
      availableSlots: 3,
    },
    {
      id: 2,
      name: "GreenCharge Hub",
      latitude: latitude - 0.008,
      longitude: longitude - 0.005,
      availableSlots: 1,
    },
    {
      id: 3,
      name: "RapidVolt Station",
      latitude: latitude + 0.005,
      longitude: longitude - 0.007,
      availableSlots: 5,
    },
  ];
}