// ======================================
// INVENTORY PIE CHART
// ======================================

const inventoryCanvas = document.getElementById("inventoryChart");

new Chart(inventoryCanvas, {
    type: "pie",

    data: {
        labels: [
            "Healthy Stock",
            "Below Reorder",
            "Critical Stock"
        ],

        datasets: [{
            data: [
                135104,
                61539,
                9874
            ],

            backgroundColor: [
                "#8fc99b",
                "#e4c879",
                "#e58b8b"
            ],

            borderColor: "#1b2820",
            borderWidth: 3
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: "bottom",

                labels: {
                    color: "#c6d2c9",
                    padding: 20
                }
            }
        }
    }
});


// ======================================
// PROCUREMENT PIE CHART
// ======================================

const procurementCanvas = document.getElementById("procurementChart");

new Chart(procurementCanvas, {
    type: "pie",

    data: {
        labels: [
            "Received",
            "Pending"
        ],

        datasets: [{
            data: [
                7485,
                127
            ],

            backgroundColor: [
                "#8fc99b",
                "#e4c879"
            ],

            borderColor: "#1b2820",
            borderWidth: 3
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: "bottom",

                labels: {
                    color: "#c6d2c9",
                    padding: 20
                }
            }
        }
    }
});


// ======================================
// WAREHOUSE BAR CHART
// ======================================

const warehouseCanvas = document.getElementById("warehouseChart");

new Chart(warehouseCanvas, {
    type: "bar",

    data: {
        labels: [
            "Kolkata",
            "Delhi",
            "Bangalore",
            "Hyderabad",
            "Mumbai"
        ],

        datasets: [{
            label: "Stock Units",

            data: [
                57200,
                38200,
                51600,
                29800,
                42500
            ],

            backgroundColor: "#8fc99b",
            borderRadius: 5
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
            x: {
                ticks: {
                    color: "#c6d2c9"
                },

                grid: {
                    display: false
                }
            },

            y: {
                beginAtZero: true,

                ticks: {
                    color: "#c6d2c9"
                },

                grid: {
                    color: "#2a3b2e"
                }
            }
        },

        plugins: {
            legend: {
                labels: {
                    color: "#c6d2c9"
                }
            }
        }
    }
});