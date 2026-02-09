/*************************************************
 * WORKZY – JavaScript Prototype Code
 * This file handles:
 * 1. Worker data
 * 2. User interaction (button click)
 * 3. Commission calculation
 * 4. Displaying results on screen
 *************************************************/


// Flat commission charged by Workzy per booking
// This matches the business model in your PPT
const COMMISSION = 30;


// Dummy worker data (acts like a small database)
// In a real app, this would come from a server
const workers = [
  {
    name: "Ramesh",
    skill: "Plumber",
    rating: 4.5,
    price: 500
  },
  {
    name: "Suresh",
    skill: "Plumber",
    rating: 4.2,
    price: 480
  },
  {
    name: "Amit",
    skill: "Carpenter",
    rating: 4.7,
    price: 520
  },
  {
    name: "Rakesh",
    skill: "Electrician",
    rating: 3.9,
    price: 450
  },
  {
    name: "Mukesh",
    skill: "Labourer",
    rating: 4.4,
    price: 570
  },
  {
    name: "Vijay",
    skill: "Truck Driver",
    rating: 0,
    price: 200
  }    
];


// This function runs when the user clicks "Find Workers"
function findWorkers() {

  // Get selected service from dropdown
  const service = document.getElementById("service").value;

  // Get location entered by the user
  const location = document.getElementById("location").value;

  // Filter workers based on selected service
  // Only workers with matching skill will be shown
  const filteredWorkers = workers.filter(worker => {
    return worker.skill === service;
  });

  // Send filtered workers to render function
  renderWorkers(filteredWorkers, service, location);
}


// This function displays workers on the screen
function renderWorkers(list, service, location) {

  // Get the div where results will be shown
  const results = document.getElementById("results");

  // Clear previous results and add a heading
  results.innerHTML = `<h3>${service} near ${location}</h3>`;

  // Loop through each worker in the filtered list
  list.forEach(worker => {

    // Calculate total payable amount (worker price + commission)
    const totalPrice = worker.price + COMMISSION;

    // Create HTML for each worker card
    results.innerHTML += `
      <div class="worker">
        <b>${worker.name}</b><br>
        Rating: ⭐ ${worker.rating}<br>
        Worker Charge: ₹${worker.price}<br>
        Workzy Commission: ₹${COMMISSION}<br>
        <p class="price">Total Payable: ₹${totalPrice}</p>
        <button onclick="bookWorker('${worker.name}')">Book</button>
      </div>
    `;
  });
}


// This function runs when the "Book" button is clicked
function bookWorker(workerName) {

  // Simple confirmation message (demo purpose)
  alert(workerName + " booked successfully via Workzy!");
}
